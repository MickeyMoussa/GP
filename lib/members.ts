export type MemberId = number | string;

export interface CommitteeInfo {
  "Committe Id": MemberId;
  Name: string | null;
  Ar_Name?: string | null;
}

export interface RoleInfo {
  id: MemberId;
  En_Role: string | null;
  Ar_Role: string | null;
  Name?: string | null;
}

export interface TeamInfo {
  "Team Id": MemberId;
  Name: string | null;
  Ar_Name?: string | null;
  "Committe id"?: MemberId | null;
  Committee_Name?: string | null;
  Committee_Ar_Name?: string | null;
}

export interface Member {
  Member_Id: number;
  Email?: string | null;
  En_First_Name: string;
  Ar_First_Name?: string | null;
  En_Last_Name?: string | null;
  Ar_Last_Name?: string | null;
  En_Role?: string | null;
  Ar_Role?: string | null;
  Role_id?: MemberId | null;
  Pic_url?: string | null;
  "Committe id"?: MemberId | null;
  "Committee ID"?: MemberId | null;
  "Team Id"?: MemberId | null;
  Committee?: CommitteeInfo | null;
  Role?: RoleInfo | null;
  Team?: TeamInfo | null;
}

export interface CommitteeGroup {
  id: MemberId | null;
  name: string;
  nameAr?: string | null;
  members: Member[];
}

export interface MembersApiResponse {
  success: true;
  data: Member[];
  committees: CommitteeGroup[];
  count: number;
}

const TEAM_COLOR_FALLBACKS = ['#21D083', '#CB01B6', '#03E0DE', '#EC0144', '#F59E0B', '#60A5FA'];
const COMMITTEE_COLOR_FALLBACKS = ['#21D083', '#CB01B6', '#03E0DE', '#EC0144', '#F59E0B', '#60A5FA'];
const CANONICAL_MEMBER_ROLES = [
  'President',
  'Vice President',
  'Consultant',
  'Committee Leader',
  'Committee Vice Leader',
  'Team Leader',
  'Vice Team Leader',
] as const;

export type CanonicalMemberRole = (typeof CANONICAL_MEMBER_ROLES)[number];
const ROLES_WITHOUT_TEAM = new Set<CanonicalMemberRole>([
  'President',
  'Vice President',
  'Consultant',
  'Committee Leader',
  'Committee Vice Leader',
]);

function getRawMemberRole(member: Member | null): string {
  if (!member) {
    return '';
  }

  return member.En_Role ?? member.Ar_Role ?? member.Role?.Name ?? '';
}

export function getMemberRoleLabel(member: Member | null): string {
  const rawRole = getRawMemberRole(member).trim();
  if (!rawRole) {
    return 'Member';
  }

  const normalizedRole = rawRole.toLowerCase();

  if (normalizedRole.includes('vice president')) {
    return 'Vice President';
  }

  if (normalizedRole.includes('president')) {
    return 'President';
  }

  if (normalizedRole.includes('consultant')) {
    return 'Consultant';
  }

  if (
    normalizedRole.includes('committee vice leader') ||
    normalizedRole.includes('vice committee leader') ||
    normalizedRole.includes('committee vice lead') ||
    normalizedRole.includes('vice committee lead')
  ) {
    return 'Committee Vice Leader';
  }

  if (
    normalizedRole.includes('vice team leader') ||
    normalizedRole.includes('team vice leader') ||
    normalizedRole.includes('vice team lead') ||
    normalizedRole.includes('team vice lead')
  ) {
    return 'Vice Team Leader';
  }

  if (
    normalizedRole.includes('committee leader') ||
    normalizedRole.includes('committee lead') ||
    normalizedRole.includes('committee head')
  ) {
    return 'Committee Leader';
  }

  if (normalizedRole.includes('team leader') || normalizedRole.includes('team lead')) {
    return 'Team Leader';
  }

  return rawRole;
}

export function shouldHideMemberTeam(member: Member | null): boolean {
  const role = getMemberRoleLabel(member);
  return ROLES_WITHOUT_TEAM.has(role as CanonicalMemberRole);
}

export function getTeamColor(teamName: string | null | undefined, fallbackColor = '#21D083'): string {
  if (!teamName) {
    return fallbackColor;
  }

  const normalizedName = teamName.toLowerCase();

  if (normalizedName.includes('tech') || normalizedName.includes('التقنية')) {
    return '#EC0144';
  }

  if (
    normalizedName.includes('project management') ||
    normalizedName.includes('pmo') ||
    normalizedName.includes('مكتب إدارة المشروع')
  ) {
    return '#21D083';
  }

  if (
    normalizedName.includes('marketing') ||
    normalizedName.includes('media') ||
    normalizedName.includes('التسويق') ||
    normalizedName.includes('الإعلام')
  ) {
    return '#03E0DE';
  }

  if (
    normalizedName.includes('public relations') ||
    normalizedName.includes('العلاقات العامة')
  ) {
    return '#CB01B6';
  }

  if (
    normalizedName.includes('operations') ||
    normalizedName.includes('logistics') ||
    normalizedName.includes('العمليات') ||
    normalizedName.includes('اللوجستيات')
  ) {
    return '#03E0DE';
  }

  if (
    normalizedName.includes('competition and stage') ||
    normalizedName.includes('المسابقات') ||
    normalizedName.includes('المسرح') ||
    normalizedName.includes('stage')
  ) {
    return '#CB01B6';
  }

  if (
    normalizedName.includes('exhibitions') ||
    normalizedName.includes('activities') ||
    normalizedName.includes('المعرض') ||
    normalizedName.includes('الفعاليات')
  ) {
    return '#21D083';
  }

  let hash = 0;
  for (const character of normalizedName) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  return TEAM_COLOR_FALLBACKS[hash % TEAM_COLOR_FALLBACKS.length] ?? fallbackColor;
}

export function getCommitteeColor(
  committeeName: string | null | undefined,
  fallbackColor = '#21D083',
  fallbackIndex = 0
): string {
  if (!committeeName) {
    return COMMITTEE_COLOR_FALLBACKS[fallbackIndex % COMMITTEE_COLOR_FALLBACKS.length] ?? fallbackColor;
  }

  const normalizedName = committeeName.toLowerCase().trim();

  if (
    normalizedName === 'pr' ||
    normalizedName.includes('public relation') ||
    normalizedName.includes('public relations') ||
    normalizedName.includes('partnership') ||
    normalizedName.includes('stage') ||
    normalizedName.includes('العلاقات العامة')
  ) {
    return '#CB01B6';
  }

  if (
    normalizedName === 'pmo' ||
    normalizedName.includes('project management') ||
    normalizedName.includes('مكتب إدارة المشروع')
  ) {
    return '#21D083';
  }

  if (
    normalizedName === 'tech' ||
    normalizedName.includes('tech and competition') ||
    normalizedName.includes('technology') ||
    normalizedName.includes('competition') ||
    normalizedName.includes('tech') ||
    normalizedName.includes('التقنية') ||
    normalizedName.includes('المسابقات')
  ) {
    return '#EC0144';
  }

  if (
    normalizedName.includes('marketing') ||
    normalizedName.includes('media') ||
    normalizedName.includes('التسويق') ||
    normalizedName.includes('الإعلام')
  ) {
    return '#03E0DE';
  }

  if (
    normalizedName.includes('event') ||
    normalizedName.includes('exhibition') ||
    normalizedName.includes('activities') ||
    normalizedName.includes('المعرض') ||
    normalizedName.includes('الفعاليات')
  ) {
    return '#21D083';
  }

  if (
    normalizedName.includes('operation') ||
    normalizedName.includes('logistic') ||
    normalizedName.includes('العمليات') ||
    normalizedName.includes('اللوجستيات')
  ) {
    return '#03E0DE';
  }

  let hash = 0;
  for (const character of normalizedName) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  return COMMITTEE_COLOR_FALLBACKS[hash % COMMITTEE_COLOR_FALLBACKS.length] ?? fallbackColor;
}
