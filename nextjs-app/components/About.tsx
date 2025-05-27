import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

export default function About() {  return (    
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-paradise/5 to-dark-bg/95">
      <div className="pt-16 mt-[-4rem] invisible"></div> {/* Reduced spacing for smaller navbar */}
      {/* Background elements */}<div className="absolute inset-0 z-0 bg-gradient-to-b from-dark-bg via-paradise/10 to-dark-bg">
        {/* Main brand color gradient overlay */}
        <div className="absolute inset-0 opacity-40 animate-pulse-slow bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-paradise/30 via-paradise/15 to-transparent"></div>
        
        {/* Subtle secondary color gradients */}
        <div className="absolute inset-0 opacity-20 animate-pulse-slow bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-game-dev/10 via-transparent to-transparent" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 opacity-20 animate-pulse-slow bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-content-blue/10 via-transparent to-transparent" style={{ animationDelay: '4s' }}></div>
        
        {/* Glowing orbs - primarily using paradise (main brand color) */}
        <div className="absolute top-[30%] left-[20%] w-80 h-80 rounded-full bg-paradise/30 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-paradise/25 blur-[120px] animate-breathe" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[60%] right-[25%] w-96 h-96 rounded-full bg-paradise/20 blur-[150px] animate-breathe" style={{ animationDelay: '6s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">        <motion.div 
          id='about'
          className="text-center mb-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >          <h2 className="text-4xl md:text-5xl font-bold text-paradise mb-4 font-cairo">
            من نحن
          </h2><p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-cairo">
            نبذة عن قيمنق + في جامعة الملك فهد للبترول والمعادن
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12">          {/* About KFUPM Gaming+ */}          <motion.div 
            className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.2 }}
          >            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-paradise text-3xl" />
            </div>            <div className="stats-card-container text-right">
              <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">قيمنق +</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className="text-gray-300 mt-4 mb-4 text-right font-cairo leading-relaxed text-base md:text-lg">
              هو الحدث الاحترافي الأبرز من نوعه في المملكة، ويُقام بمبادرة من طلاب جامعة الملك فهد للبترول والمعادن، بهدف تمكين المواهب الشابة والارتقاء بصناعة الألعاب في المملكة. يجمع الحدث تحت مظلته مسارات متنوعة تشمل تطوير الألعاب، الرياضات الإلكترونية، صناعة المحتوى، البحث والابتكار، التراث الثقافي، وريادة الأعمال في مجال الألعاب. ويستقطب الحدث المبتدئين، والهواة، والمحترفين، إلى جانب الشركات المحلية والعالمية، والمستثمرين، وصناع القرار. تُعد هذه المنصة فرصة استثنائية لبناء جسور التعاون، وتعزيز المجتمع الإبداعي، وخلق تجارب ملهمة لا تُنسى.
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-paradise text-3xl" />
            </div>
          </motion.div>            {/* KFUPM Gaming+ Vision */}          <motion.div 
            className="bg-gradient-to-bl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false, amount: 0.2 }}
          >            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-content-blue text-3xl" />
            </div>            <div className="stats-card-container text-right">
              <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">الرؤية والرسالة</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className="text-gray-300 mt-4 mb-4 text-right font-cairo leading-relaxed text-base md:text-lg">
              أن يكون +KFUPM Gaming الحدث الجامعي الأبرز والأكثر تأثيرًا في مجال الألعاب من خلال منصة متكاملة تجمع بين الإبداع، التنافس، الابتكار، والثقافة. يهدف الحدث إلى تمكين المشاركين من تطوير مهاراتهم التقنية، الإبداعية، والثقافية عبر مسارات متخصصة. وتعكس هذه المبادرة التزام جامعة الملك فهد للبترول والمعادن بدعم المواهب الشابة، وتعزيز التبادل الثقافي، ونشر الوعي بقيمة الألعاب كوسيلة تعليمية ترفيهية، بما يتماشى مع رؤية المملكة 2030 في جعل المملكة مركزًا عالميًا لصناعة الألعاب والتقنيات الإبداعية.
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-content-blue text-3xl" />
            </div>
          </motion.div>
        </div>        {/* Why Gaming+ Section */}        <motion.div 
          id="why-gaming"
          className="mt-16 bg-gradient-to-tr from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
        >          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-paradise text-3xl" />
          </div>          <div className="stats-card-container text-right">
            <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">لماذا قيمنق+ ؟</h3>
            <div className="stats-card-underline"></div>
          </div>
          <h4 className="text-3xl font-cairo font-bold mt-4 mb-3 text-white text-right">قطاع الألعاب في المملكة العربية السعودية</h4>
          
          <div className="space-y-6 text-right">
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">رؤية 2030:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تستثمر السعودية 142.5 مليار ريال سعودي لتنوّع اقتصادها ولتصبح مركزاً عالمياً للألعاب بحلول عام 2030
                (CGCSaudi).
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">السوق المتنامي:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                من المتوقع أن ينمو سوق الألعاب السعودي من 3.75 مليار ريال سعودي في 2021 إلى 25.5 مليار ريال سعودي بحلول عام 2030
                (Mastercard).
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">مشاركة الشباب:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                مع كون 67٪ من السكان من اللاعبين، يقود الشباب السعودي النمو السريع في قطاع الألعاب
                (Arab News).
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">كأس العالم للرياضات الإلكترونية:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                استضافت السعودية كأس العالم للرياضات الإلكترونية، بجوائز تتجاوز 225 مليون ريال سعودي، وجذبت 1,500 إعلامي من أنحاء العالم
                (Alarabiya).
              </p>
            </div>
          </div>
          
            <div className="flex justify-start mt-4">
          </div>
            <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-paradise text-3xl" />
          </div>
        </motion.div>        {/* Event Goals Section */}        <motion.div 
          id='why-KFUPM'
          className="mt-16 bg-gradient-to-tl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-paradise text-3xl" />
          </div>
          <div className="stats-card-container text-right">
            <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">لماذا جامعة الملك فهد للبترول والمعادن؟</h3>
            <div className="stats-card-underline mb-2"></div>
          </div>
          <div className="space-y-6 text-right">
            <div>
              <h5 className=" text-xl font-cairo font-bold text-content-blue mb-2">الابتكار:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تعمل جامعة الملك فهد للبترول والمعادن حالياً على تطوير منهج يُعنى بثقافة الألعاب. كما تهدف إلى إنشاء 4 ألعاب مستقبلاً لجوانب عام 2028
                (KFUPMGamingandEsports).
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-content-blue mb-2">التمكين:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تسعى الجامعة لدعم نمو مطوري الألعاب في المملكة العربية السعودية من خلال معمل تطوير واختبار الألعاب الخاص بها الذي يتم إنشاؤه حالياً وفقاً لمواصفات AAA.
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-content-blue mb-2">برامج جديدة:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                استحداث مسارات دراسية جديدة متخصصة بالألعاب ضمن برامج البكالوريوس والماجستير.
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-content-blue mb-2">الريادة الإقليمية:</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تُعدّ جامعة الملك فهد للبترول والمعادن الأولى في المملكة ومنطقة الخليج والشرق الأوسط وشمال أفريقيا في عدد الأوراق العلمية المنشورة في الذكاء الاصطناعي
                (Aawsat).
              </p>
            </div>
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-paradise text-3xl" />
          </div>
        </motion.div>
        
        <motion.div 
          id='event-goals'
          className="mt-16 bg-gradient-to-tl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-paradise text-3xl" />
          </div>
          <div className="stats-card-container text-right">
            <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">أهداف الحدث</h3>
            <div className="stats-card-underline mb-2"></div>
          </div>
            <div className="space-y-8 text-right">
            <div>
              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                رفع الوعي المجتمعي بقطاع الألعاب والثقافة المرتبطة به
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                الترويج للألعاب الرقمية وألعاب الطاولة، وصناعة المحتوى، والرياضات التنافسية، كمسارات مهنية مجدية، وتسليط الضوء على تأثيرها في الابتكار، التعليم، والحفاظ على الهوية الثقافية.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                تعزيز الرياضات الإلكترونية والذهنية كمجال احترافي
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تنظيم بطولات احترافية في ألعاب الفيديو وألعاب الطاولة، مع ورش تدريبية وجلسات تطوير مهارات بإشراف محترفين، لتأهيل لاعبين قادرين على المنافسة محليًا ودوليًا.
              </p>
            </div>
            
            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                تشجيع تطوير الألعاب المحلية والابتكار التقني
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                إطلاق تحديات Game Jam وهاكاثونات، واستضافة ورش متخصصة في تصميم الألعاب، وتقنيات الذكاء الاصطناعي والواقع الممتد المرتبطة بالألعاب، لتحفيز الإبداع المحلي وإيجاد حلول جديدة في صناعة الألعاب.
              </p>
            </div>
            
            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                دعم صناع المحتوى وتنمية مهاراتهم الرقمية
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                توفير ورش عمل ولقاءات مع مؤثرين في مجالات البث، التعديل، والبودكاست، بالإضافة إلى مسابقات لأفضل محتوى مرئي ومسموع وتعاونات مع مؤثرين محليين وعالميين.
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                تمكين ريادة الأعمال في مجال الألعاب
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                إتاحة منصات لعرض أفكار ومشاريع الألعاب أمام مستثمرين وحاضنات أعمال، مع تنظيم جلسات إرشادية وفعاليات لدعم المشاريع الناشئة.
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                بناء شبكة مهنية شاملة ومستدامة
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تسهيل التواصل بين الطلبة، المطورين، المستثمرين، والمؤسسات الأكاديمية والصناعية من خلال فعاليات تفاعلية وورش عمل وشبكات دعم مهني لإتاحة الفرص التدريبية والوظيفية للطلاب وحديثي التخرج وذوي الخبرة.
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                الاحتفاء بالتراث الثقافي كمصدر إلهام للألعاب
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                عرض الألعاب التقليدية والقصص الشعبية من مختلف الثقافات، وتحفيز المشاركين على إعادة تصورها كألعاب رقمية أو ورقية، مما يعزز التبادل الثقافي والإبداع.
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                تعزيز البحث العلمي والابتكار في مجالات الألعاب
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                تنظيم معارض وجلسات نقاش علمية لعرض أبحاث ومشاريع طلابية وأكاديمية، ومشاركة خبراء في تقنيات الواقع الافتراضي والمعزز، والذكاء الاصطناعي وتأثيرها في صناعة الألعاب.
              </p>
            </div>
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-paradise text-3xl" />
          </div>
        </motion.div>
      </div>
      
      
    </section>
  );
}
