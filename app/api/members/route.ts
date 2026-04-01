import { NextResponse } from 'next/server';

import type { CommitteeGroup, CommitteeInfo, Member, MemberId, RoleInfo, TeamInfo } from '@/lib/members';
import { supabaseServer } from '@/lib/supabaseServer';

export const dynamic = 'force-dynamic';

type MemberRow = {
  Member_Id: number | string;
  'Committe id': MemberId | null;
  'Team Id': MemberId | null;
  En_First_Name: string | null;
  En_Last_Name: string | null;
  Email: string | null;
  Role_id: MemberId | null;
  Pic_url: string | null;
};

type GenericRow = Record<string, unknown>;

const COMMITTEE_NAME_KEYS = ['Name', 'En_Name', 'Committee Name', 'committee_name', 'name', 'name_en'];
const COMMITTEE_ARABIC_NAME_KEYS = ['Ar_Name', 'Committee Name Ar', 'committee_name_ar', 'name_ar', 'name_arabic'];
const ROLE_ENGLISH_KEYS = ['En_Role', 'En_Name', 'Name', 'Role', 'Title', 'role', 'name', 'title', 'name_en'];
const ROLE_ARABIC_KEYS = ['Ar_Role', 'Ar_Name', 'role_ar', 'name_ar', 'title_ar', 'name_arabic'];
const TEAM_NAME_KEYS = ['Name', 'En_Name', 'Team Name', 'team_name', 'name', 'name_en'];
const TEAM_ARABIC_NAME_KEYS = ['Ar_Name', 'Team Name Ar', 'team_name_ar', 'name_ar', 'name_arabic'];
const TEAM_COMMITTEE_ID_KEYS = ['Committe id', 'Committee id', 'Committee Id', 'committee_id', 'Committee_ID'];
const TEAM_COMMITTEE_NAME_KEYS = ['Committee Name', 'Committee_Name', 'committee_name', 'Committee', 'Committee En'];
const TEAM_COMMITTEE_ARABIC_NAME_KEYS = ['Committee Name Ar', 'committee_name_ar', 'Committee Ar', 'Committee_Ar'];

const noStoreHeaders = {
  'Cache-Control': 'no-store, max-age=0',
};

const emptyLookup = { data: [] as GenericRow[], error: null };

function normalizeId(value: unknown): MemberId | null {
  if (typeof value === 'number' || typeof value === 'string') {
    return value;
  }
  return null;
}

function normalizeNumericId(value: unknown): number {
  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  return 0;
}

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function pickFirstString(row: GenericRow, keys: string[]): string | null {
  for (const key of keys) {
    const value = asNonEmptyString(row[key]);
    if (value) {
      return value;
    }
  }
  return null;
}

function pickFirstId(row: GenericRow, keys: string[]): MemberId | null {
  for (const key of keys) {
    const value = normalizeId(row[key]);
    if (value !== null) {
      return value;
    }
  }
  return null;
}

function getLookupKey(value: MemberId | null | undefined): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  return String(value);
}

function buildCommitteeInfo(row: GenericRow): CommitteeInfo | null {
  const id = normalizeId(row['Committe Id']);
  if (id === null) {
    return null;
  }

  return {
    'Committe Id': id,
    Name: pickFirstString(row, COMMITTEE_NAME_KEYS),
    Ar_Name: pickFirstString(row, COMMITTEE_ARABIC_NAME_KEYS),
  };
}

function buildRoleInfo(row: GenericRow): RoleInfo | null {
  const id = normalizeId(row.id);
  if (id === null) {
    return null;
  }

  const englishRole = pickFirstString(row, ROLE_ENGLISH_KEYS);
  const arabicRole = pickFirstString(row, ROLE_ARABIC_KEYS);
  const fallbackRole = englishRole ?? arabicRole;

  return {
    id,
    En_Role: englishRole ?? fallbackRole ?? null,
    Ar_Role: arabicRole ?? fallbackRole ?? null,
    Name: pickFirstString(row, ['Name', 'name']),
  };
}

function buildTeamInfo(row: GenericRow): TeamInfo | null {
  const id = normalizeId(row['Team Id']);
  if (id === null) {
    return null;
  }

  return {
    'Team Id': id,
    Name: pickFirstString(row, TEAM_NAME_KEYS),
    Ar_Name: pickFirstString(row, TEAM_ARABIC_NAME_KEYS),
    'Committe id': pickFirstId(row, TEAM_COMMITTEE_ID_KEYS),
    Committee_Name: pickFirstString(row, TEAM_COMMITTEE_NAME_KEYS),
    Committee_Ar_Name: pickFirstString(row, TEAM_COMMITTEE_ARABIC_NAME_KEYS),
  };
}

function resolveMemberCommittee(
  memberCommitteeId: MemberId | null | undefined,
  team: TeamInfo | null,
  committeesById: Map<string, CommitteeInfo>
): { committeeId: MemberId | null; committee: CommitteeInfo | null } {
  const effectiveCommitteeId = memberCommitteeId ?? team?.['Committe id'] ?? null;
  const committeeFromLookup =
    committeesById.get(getLookupKey(effectiveCommitteeId) ?? '') ?? null;

  if (committeeFromLookup) {
    return {
      committeeId: effectiveCommitteeId,
      committee: committeeFromLookup,
    };
  }

  if (team?.Committee_Name || team?.Committee_Ar_Name) {
    return {
      committeeId: effectiveCommitteeId,
      committee: {
        'Committe Id': effectiveCommitteeId ?? team['Team Id'],
        Name: team.Committee_Name ?? null,
        Ar_Name: team.Committee_Ar_Name ?? null,
      },
    };
  }

  return {
    committeeId: effectiveCommitteeId,
    committee: null,
  };
}

function compareMembers(left: Member, right: Member): number {
  const leftName = `${left.En_First_Name ?? ''} ${left.En_Last_Name ?? ''}`.trim().toLowerCase();
  const rightName = `${right.En_First_Name ?? ''} ${right.En_Last_Name ?? ''}`.trim().toLowerCase();
  return leftName.localeCompare(rightName);
}

function buildCommitteeGroups(members: Member[]): CommitteeGroup[] {
  const groups = new Map<string, CommitteeGroup>();

  for (const member of members) {
    const committeeId = member['Committe id'] ?? member['Committee ID'] ?? null;
    const committeeName = member.Committee?.Name ?? null;
    const committeeNameAr = member.Committee?.Ar_Name ?? null;

    if (committeeId === null && !committeeName) {
      continue;
    }

    const key = getLookupKey(committeeId) ?? committeeName ?? 'committee:unknown';
    const existingGroup = groups.get(key);

    if (existingGroup) {
      existingGroup.members.push(member);
      continue;
    }

    groups.set(key, {
      id: committeeId,
      name: committeeName ?? 'Unassigned Committee',
      nameAr: committeeNameAr,
      members: [member],
    });
  }

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      members: [...group.members].sort(compareMembers),
    }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const emailParam = searchParams.get('email');
    const normalizedEmail = emailParam?.trim().toLowerCase() || null;

    let query = supabaseServer
      .from('GamingPlusMember')
      .select(`
        Member_Id,
        "Committe id",
        "Team Id",
        En_First_Name,
        En_Last_Name,
        Email,
        Role_id,
        Pic_url
      `);

    if (normalizedEmail) {
      query = query.ilike('Email', normalizedEmail).limit(1);
    } else {
      query = query
        .order('En_First_Name', { ascending: true })
        .order('En_Last_Name', { ascending: true });
    }

    const membersResult = await query;

    if (membersResult.error) {
      console.error('Members fetch failed', membersResult.error);
      return NextResponse.json(
        { error: `Database error: ${membersResult.error.message}` },
        { status: 500, headers: noStoreHeaders }
      );
    }

    const memberRows = (membersResult.data as MemberRow[] | null) ?? [];
    const committeeIds = Array.from(
      new Set(memberRows.map((member) => member['Committe id']).filter((value): value is MemberId => value !== null))
    );
    const roleIds = Array.from(
      new Set(memberRows.map((member) => member.Role_id).filter((value): value is MemberId => value !== null))
    );
    const teamIds = Array.from(
      new Set(memberRows.map((member) => member['Team Id']).filter((value): value is MemberId => value !== null))
    );

    const [committeeResult, roleResult, teamResult] = await Promise.all([
      committeeIds.length > 0
        ? supabaseServer.from('Committee').select('*').in('"Committe Id"', committeeIds)
        : Promise.resolve(emptyLookup),
      roleIds.length > 0
        ? supabaseServer.from('Role').select('*').in('id', roleIds)
        : Promise.resolve(emptyLookup),
      teamIds.length > 0
        ? supabaseServer.from('Teams').select('*').in('"Team Id"', teamIds)
        : Promise.resolve(emptyLookup),
    ]);

    if (committeeResult.error) {
      console.error('Committee lookup failed', committeeResult.error);
    }

    if (roleResult.error) {
      console.error('Role lookup failed', roleResult.error);
    }

    if (teamResult.error) {
      console.error('Team lookup failed', teamResult.error);
    }

    const committeesById = new Map<string, CommitteeInfo>();
    for (const row of (committeeResult.data as GenericRow[] | null) ?? []) {
      const committee = buildCommitteeInfo(row);
      const key = getLookupKey(committee?.['Committe Id']);
      if (committee && key) {
        committeesById.set(key, committee);
      }
    }

    const rolesById = new Map<string, RoleInfo>();
    for (const row of (roleResult.data as GenericRow[] | null) ?? []) {
      const role = buildRoleInfo(row);
      const key = getLookupKey(role?.id);
      if (role && key) {
        rolesById.set(key, role);
      }
    }

    const teamsById = new Map<string, TeamInfo>();
    for (const row of (teamResult.data as GenericRow[] | null) ?? []) {
      const team = buildTeamInfo(row);
      const key = getLookupKey(team?.['Team Id']);
      if (team && key) {
        teamsById.set(key, team);
      }
    }

    const members: Member[] = memberRows
      .map((memberRow) => {
        const roleId = memberRow.Role_id;
        const teamId = memberRow['Team Id'];
        const role = rolesById.get(getLookupKey(roleId) ?? '') ?? null;
        const team = teamsById.get(getLookupKey(teamId) ?? '') ?? null;
        const { committeeId, committee } = resolveMemberCommittee(
          memberRow['Committe id'],
          team,
          committeesById
        );

        return {
          Member_Id: normalizeNumericId(memberRow.Member_Id),
          Email: asNonEmptyString(memberRow.Email),
          En_First_Name: asNonEmptyString(memberRow.En_First_Name) ?? '',
          Ar_First_Name: null,
          En_Last_Name: asNonEmptyString(memberRow.En_Last_Name),
          Ar_Last_Name: null,
          En_Role: role?.En_Role ?? role?.Name ?? null,
          Ar_Role: role?.Ar_Role ?? role?.Name ?? null,
          Role_id: roleId,
          Pic_url: asNonEmptyString(memberRow.Pic_url),
          'Committe id': committeeId,
          'Committee ID': committeeId,
          'Team Id': teamId,
          Committee: committee,
          Role: role,
          Team: team,
        };
      })
      .sort(compareMembers);

    const payload = {
      success: true as const,
      data: members,
      committees: buildCommitteeGroups(members),
      count: members.length,
    };

    return NextResponse.json(payload, { headers: noStoreHeaders });
  } catch (error: unknown) {
    console.error('Members API request failed', error);
    return NextResponse.json(
      { error: `Connection error: ${error instanceof Error ? error.message : String(error)}` },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
