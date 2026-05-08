// mock-data.js — sample data
window.SMS = window.SMS || {};
window.SMS.data = (function(){
  const school = {
    nameAr: 'مدرسة الأندلس النموذجية',
    nameEn: 'Al-Andalus Model School',
    address: '12 Tahrir St, Cairo, Egypt',
    phone: '+20 2 1234 5678',
    email: 'info@andalus-school.edu.eg',
    principalAr: 'د. محمود حسن',
    principalEn: 'Dr. Mahmoud Hassan'
  };

  const stages = [
    { code:'P',  nameAr:'المرحلة الابتدائية', nameEn:'Primary' },
    { code:'PR', nameAr:'المرحلة الإعدادية',  nameEn:'Preparatory' },
    { code:'S',  nameAr:'المرحلة الثانوية',   nameEn:'Secondary' }
  ];
  const grades = [
    { code:'G1', nameAr:'الصف الأول الابتدائي', nameEn:'Grade 1', stage:'P' },
    { code:'G2', nameAr:'الصف الثاني الابتدائي', nameEn:'Grade 2', stage:'P' },
    { code:'G3', nameAr:'الصف الثالث الابتدائي', nameEn:'Grade 3', stage:'P' },
    { code:'G4', nameAr:'الصف الرابع الابتدائي', nameEn:'Grade 4', stage:'P' },
    { code:'G5', nameAr:'الصف الخامس الابتدائي', nameEn:'Grade 5', stage:'P' },
    { code:'G6', nameAr:'الصف السادس الابتدائي', nameEn:'Grade 6', stage:'P' }
  ];
  const classes = [{code:'1A'},{code:'2A'},{code:'3A'},{code:'4A'},{code:'5A'},{code:'6A'},{code:'6B'}];
  const sections = [{code:'A'},{code:'B'},{code:'C'}];

  const subjects = [
    { code:'MATH', nameAr:'الرياضيات', nameEn:'Math', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'AR',   nameAr:'اللغة العربية', nameEn:'Arabic', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'EN',   nameAr:'اللغة الإنجليزية', nameEn:'English', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'SCI',  nameAr:'العلوم', nameEn:'Science', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'REL',  nameAr:'التربية الدينية', nameEn:'Religion', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'SOC',  nameAr:'الدراسات الاجتماعية', nameEn:'Social Studies', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'CMP',  nameAr:'الحاسب الآلي', nameEn:'Computer', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'ART',  nameAr:'الفنون', nameEn:'Art', written:50, behavior:5, oral:5, activity:5, total:65 },
    { code:'PE',   nameAr:'التربية الرياضية', nameEn:'Physical Education', written:50, behavior:5, oral:5, activity:5, total:65 }
  ];

  const students = [
    { code:'STU2025001', nameAr:'أحمد محمد علي', nameEn:'Ahmed Mohamed Ali', gender:'M', grade:'G6', cls:'6A', section:'A', dob:'15/03/2014', mobile:'+20 100 111 2233', parentAr:'محمد علي', parentEn:'Mohamed Ali', avatar:'x1', status:'active' },
    { code:'STU2025002', nameAr:'فاطمة الزهراء حسن', nameEn:'Fatima Al-Zahraa Hassan', gender:'F', grade:'G6', cls:'6A', section:'A', dob:'02/07/2014', mobile:'+20 100 222 3344', parentAr:'حسن إبراهيم', parentEn:'Hassan Ibrahim', avatar:'x2', status:'active' },
    { code:'STU2025003', nameAr:'يوسف إبراهيم سعيد', nameEn:'Youssef Ibrahim Saeed', gender:'M', grade:'G5', cls:'5A', section:'B', dob:'21/11/2015', mobile:'+20 100 333 4455', parentAr:'إبراهيم سعيد', parentEn:'Ibrahim Saeed', avatar:'x3', status:'active' },
    { code:'STU2025004', nameAr:'مريم خالد عبد الله', nameEn:'Mariam Khaled Abdullah', gender:'F', grade:'G5', cls:'5A', section:'A', dob:'07/01/2015', mobile:'+20 100 444 5566', parentAr:'خالد عبد الله', parentEn:'Khaled Abdullah', avatar:'x6', status:'active' },
    { code:'STU2025005', nameAr:'عمر طارق محمود', nameEn:'Omar Tarek Mahmoud', gender:'M', grade:'G4', cls:'4A', section:'A', dob:'30/05/2016', mobile:'+20 100 555 6677', parentAr:'طارق محمود', parentEn:'Tarek Mahmoud', avatar:'x4', status:'active' },
    { code:'STU2025006', nameAr:'ليلى أحمد فؤاد', nameEn:'Layla Ahmed Fouad', gender:'F', grade:'G4', cls:'4A', section:'B', dob:'12/09/2016', mobile:'+20 100 666 7788', parentAr:'أحمد فؤاد', parentEn:'Ahmed Fouad', avatar:'x5', status:'active' },
    { code:'STU2025007', nameAr:'كريم وليد رمزي', nameEn:'Karim Walid Ramzi', gender:'M', grade:'G6', cls:'6B', section:'B', dob:'23/12/2014', mobile:'+20 100 777 8899', parentAr:'وليد رمزي', parentEn:'Walid Ramzi', avatar:'x7', status:'active' },
    { code:'STU2025008', nameAr:'نور هاني سامي', nameEn:'Noor Hany Samy', gender:'F', grade:'G6', cls:'6B', section:'A', dob:'04/04/2014', mobile:'+20 100 888 9900', parentAr:'هاني سامي', parentEn:'Hany Samy', avatar:'x8', status:'active' },
    { code:'STU2025009', nameAr:'حسام عاطف زكي', nameEn:'Hossam Atef Zaki', gender:'M', grade:'G3', cls:'3A', section:'A', dob:'19/06/2017', mobile:'+20 100 999 0011', parentAr:'عاطف زكي', parentEn:'Atef Zaki', avatar:'x1', status:'active' },
    { code:'STU2025010', nameAr:'سارة شريف جمال', nameEn:'Sara Sherif Gamal', gender:'F', grade:'G3', cls:'3A', section:'B', dob:'25/02/2017', mobile:'+20 101 111 2233', parentAr:'شريف جمال', parentEn:'Sherif Gamal', avatar:'x2', status:'inactive' },
    { code:'STU2025011', nameAr:'بلال مصطفى عادل', nameEn:'Bilal Mostafa Adel', gender:'M', grade:'G2', cls:'2A', section:'A', dob:'14/08/2018', mobile:'+20 101 222 3344', parentAr:'مصطفى عادل', parentEn:'Mostafa Adel', avatar:'x3', status:'active' },
    { code:'STU2025012', nameAr:'جنى عمرو حلمي', nameEn:'Jana Amr Helmy', gender:'F', grade:'G1', cls:'1A', section:'C', dob:'10/10/2019', mobile:'+20 101 333 4455', parentAr:'عمرو حلمي', parentEn:'Amr Helmy', avatar:'x6', status:'active' }
  ];

  const teachers = [
    { code:'TCH001', nameAr:'أ. منى عبد الحميد', nameEn:'Ms. Mona Abdelhamid', specAr:'الرياضيات', specEn:'Math',     username:'mona.a', subjects:3, status:'active', avatar:'x2' },
    { code:'TCH002', nameAr:'أ. رامي صلاح', nameEn:'Mr. Rami Salah',           specAr:'اللغة العربية', specEn:'Arabic',username:'rami.s', subjects:2, status:'active', avatar:'x1' },
    { code:'TCH003', nameAr:'أ. هدى نجيب', nameEn:'Ms. Hoda Naguib',           specAr:'اللغة الإنجليزية', specEn:'English', username:'hoda.n', subjects:2, status:'active', avatar:'x6' },
    { code:'TCH004', nameAr:'أ. خالد عبد الرحمن', nameEn:'Mr. Khaled Abdelrahman', specAr:'العلوم', specEn:'Science', username:'khaled.a', subjects:2, status:'active', avatar:'x3' },
    { code:'TCH005', nameAr:'أ. أمل سعد', nameEn:'Ms. Amal Saad',              specAr:'التربية الدينية', specEn:'Religion', username:'amal.s', subjects:1, status:'active', avatar:'x5' },
    { code:'TCH006', nameAr:'أ. تامر فهيم', nameEn:'Mr. Tamer Fahim',          specAr:'الحاسب الآلي', specEn:'Computer', username:'tamer.f', subjects:2, status:'inactive', avatar:'x4' }
  ];

  // Marks for STU2025001 Term 1 — full grid sample
  const marksGridSample = students.slice(0,12).map((s,i)=>({
    student: s,
    written: [45,42,38,47,48,40,35,49,44,30,46,41][i],
    behavior:[5,5,4,5,5,5,4,5,5,3,5,5][i],
    oral:    [4,5,4,5,5,5,3,4,5,4,4,4][i],
    activity:[5,4,5,5,5,4,4,5,5,4,5,5][i],
    absDays: [0,0,1,0,0,2,3,0,0,5,0,1][i]
  }));

  const notifications = [
    { ar:'تم اعتماد درجة الرياضيات في امتحان منتصف الفصل للطالب أحمد محمد: 45/50.', en:'Math midterm grade approved for Ahmed Mohamed: 45/50.', when:'10:24', status:'sent' },
    { ar:'تم تسجيل الطالبة فاطمة في الصف السادس - الفصل أ للعام 2025-2026.', en:'Fatima enrolled in Grade 6 - Section A for 2025-2026.', when:'09:50', status:'sent' },
    { ar:'تذكير: امتحان اللغة الإنجليزية يوم الأحد القادم.', en:'Reminder: English exam next Sunday.', when:'08:15', status:'sent' },
    { ar:'الطالب عمر تغيب عن حصة العلوم اليوم.', en:'Omar was absent from Science class today.', when:'أمس', status:'failed' },
    { ar:'كشف درجات الفصل الأول جاهز للتحميل.', en:'Term 1 report card is ready to download.', when:'2 d', status:'sent' },
    { ar:'موعد اجتماع أولياء الأمور: الخميس الساعة 5 مساءً.', en:'Parent-teacher meeting: Thursday at 5 PM.', when:'3 d', status:'sent' },
    { ar:'تنويه: تم تحديث جدول الامتحانات.', en:'Note: exam timetable updated.', when:'4 d', status:'pending' }
  ];

  const stagesData = [
    { stage:'P',  count: 642 },
    { stage:'PR', count: 412 },
    { stage:'S',  count: 193 }
  ];
  const gradesData = grades.map((g,i)=>({ grade: g.code, count: [98,112,105,121,108,98][i] }));

  const auditLog = [
    { when:'2026-04-12 10:31', user:'mona.a',   action:'updated',  entity:'Student STU2025001', diff:{ status:['active','active'] } },
    { when:'2026-04-12 10:14', user:'admin',    action:'created',  entity:'Policy "Teacher"',   diff:{} },
    { when:'2026-04-11 17:02', user:'rami.s',   action:'submitted',entity:'Marks Term1 / 6A / Math', diff:{} },
    { when:'2026-04-11 16:48', user:'hoda.n',   action:'logged_in',entity:'Session',            diff:{} },
    { when:'2026-04-11 09:20', user:'admin',    action:'enrolled', entity:'87 students rolled-over to G7', diff:{} }
  ];

  const exports = [
    { type:'Class Report — 6A',  at:'2026-04-12 11:02', status:'done',    by:'mona.a' },
    { type:'Roll-over Job',      at:'2026-04-11 09:20', status:'done',    by:'admin'  },
    { type:'Students Excel',     at:'2026-04-10 14:55', status:'pending', by:'mona.a' },
    { type:'Failure list — G6',  at:'2026-04-08 13:11', status:'failed',  by:'rami.s' }
  ];

  return {
    school, stages, grades, classes, sections, subjects,
    students, teachers, marksGridSample, notifications,
    stagesData, gradesData, auditLog, exports,
    currentYear: '2025-2026',
    semester: 'Term 1'
  };
})();
