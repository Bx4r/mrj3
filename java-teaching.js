/* Java-only, cumulative code explanations. Existing IDs and progress remain stable. */
(()=>{
'use strict';
const course=Marjaa.courses.get('csc2302');
const walkthroughs={
  "oop": [
    "ابدأ بما يمثله البرنامج: الطالب له اسم ودرجة، ويقدر يعرضهما. الكلاس يجمع الحقول التي تخزّن البيانات والدوال التي تنفّذ الأفعال، وهذا يسهّل إعادة الاستخدام وتنظيم البرنامج.",
    "Start with what the program represents. A student has a name and grade and can display them. A class groups data fields and action methods, making reuse and organization easier."
  ],
  "class": [
    "class تعرّف القالب، وStudent اسم تختاره له. String يخزّن نصًا وint عددًا صحيحًا. void يعني أن display لا تعيد قيمة، و{} تحصر جسمها، و; تنهي التعليمة. System.out.println تطبع القيمة ثم تبدأ سطرًا جديدًا.",
    "class declares the template, and Student is its chosen name. String stores text and int stores an integer. void means display returns no value, braces enclose its body, and a semicolon ends a statement. System.out.println prints a value and starts a new line."
  ],
  "creation": [
    "في Student s = new Student()، الجزء Student s يعلن مرجعًا، وnew ينشئ كائنًا، وStudent() يستدعي الباني. بعد الإنشاء تشير s إلى الكائن. اكتب بياناته عبر s.name واستدع أفعاله عبر s.display().",
    "In Student s = new Student(), Student s declares a reference, new creates an object, and Student() invokes its constructor. Then s refers to that object. Use s.name for its data and s.display() to call an action."
  ],
  "fields": [
    "int x = 10 حقل لكل كائن. a وb كائنان مستقلان، لذلك b.x = 20 تغيّر الثاني فقط، والطباعة تعطي 10 ثم 20. لإضافة ثابت، اكتب final int limit = 10، وأي إسناد جديد له يسبب خطأ ترجمة.",
    "int x = 10 is an instance field. Since a and b are separate objects, b.x = 20 changes only the second, giving 10 then 20. Declare a constant with final int limit = 10. Reassigning it causes a compilation error."
  ],
  "static": [
    "نبدأ بـ Test.first() فتطبع A من دون كائن. بعدها new Test() يسمح باستدعاء second فتطبع B. public تتعلق بمن يسمح له بالوصول، وstatic بانتماء الدالة للكلاس، لذلك ممكن تجتمعان في public static.",
    "Test.first() prints A without an instance. Creating new Test() then lets us call second, which prints B. public controls access while static makes the method belong to the class, so public static can combine both."
  ],
  "access": [
    "public يسمح بالوصول عندما يكون الصنف نفسه متاحًا، وprivate داخل الصنف، وغياب المعدّل داخل الحزمة. protected يسمح داخل الحزمة وللوريث وفق قواعد الوصول. للوصول إلى age من خارج Person، وفر دالة عامة بدل قراءة الحقل الخاص مباشرة.",
    "public permits access when its class is accessible, private restricts it to the class, and no modifier gives package access. protected also supports subclass access under its rules. To expose age outside Person, provide a public method rather than reading the private field directly."
  ],
  "this": [
    "الباني Student(int age) يستقبل العمر، واسمه يطابق الصنف ولا يكتب له نوع إرجاع. في this.age = age، اليسار حقل الكائن الحالي واليمين المعامل. new Student(20) يخزن 20 في حقل الكائن الجديد.",
    "Student(int age) receives an age. A constructor matches its class name and has no return type. In this.age = age, the left side is the current object's field and the right side is the parameter. new Student(20) stores 20 in that object."
  ],
  "params": [
    "في التعريف، String name وint age معاملان لهما نوع وترتيب. عند show(\"Ahmed\", 20) تنتقل القيم إلى name وage، ثم + يجمع النص والفراغ والعمر في Ahmed 20. اكتب الدالة أولًا، ثم استدعها بقيم توافق الترتيب والأنواع.",
    "In the declaration, String name and int age are typed, ordered parameters. show(\"Ahmed\", 20) supplies their arguments, and + joins the text, space and age into Ahmed 20. Declare the method, then call it with matching types and order."
  ],
  "return": [
    "ينفذ calc(4) أولًا، فتأخذ x القيمة 4 وتطبع Hello، ثم return x + 1 يعيد 5 وينهي الدالة. الطباعة الخارجية تستقبل 5 وتعرضها في السطر التالي. اختر int للدالة التي تعيد عددًا وvoid لما ينفّذ عملًا فقط.",
    "calc(4) runs first, sets x to 4 and prints Hello. Then return x + 1 returns 5 and exits the method. The outer println receives and prints 5 on the next line. Use int for an integer result and void for an action without a result."
  ],
  "overload": [
    "add(2,3) تطابق نسخة int فتعيد 5، وadd(2.5,3.0) تطابق double فتعيد 5.5. لإنشاء نسخة إضافية غيّر عدد المعاملات أو أنواعها أو ترتيب الأنواع، لأن تغيير نوع الإرجاع وحده لا يصنع توقيعًا مختلفًا.",
    "add(2,3) matches int parameters and returns 5. add(2.5,3.0) matches double and returns 5.5. Another overload needs a different number, type or order of parameter types. Changing only the return type does not change the signature."
  ],
  "scope": [
    "ابدأ من مكان التعريف واتبع الأقواس. x متاح داخل if لأنه معرّف خارجها، لكن y ينتهي نطاقه عند إغلاقها. لذلك x+y يطبع 15، وإضافة طباعة y خارج if تمنع ترجمة البرنامج كاملًا.",
    "Start at the declaration and follow the braces. x is available inside if because it was declared outside, while y goes out of scope when if closes. Thus x+y prints 15. Adding a later use of y prevents the whole program from compiling."
  ],
  "encap": [
    "عرّف name كحقل private، ثم getName تعيده وsetName تستقبل بديله. يمكن لاحقًا إضافة تحقق داخل setName دون تغيير طريقة استدعائها من الخارج. التغليف يجمع البيانات وعملياتها ويضبط الوصول إليها.",
    "Make name private. getName returns it, and setName accepts a replacement. You can later add validation inside setName without changing callers. Encapsulation groups data with operations and controls access to it."
  ],
  "getset": [
    "new Person() ينشئ الكائن، وsetName(\"Fahad\") يمرّر النص ويحفظه، ثم getName() تعيده للطباعة. عند كتابة getter حدد نوع الحقل كنوع الإرجاع، وعند كتابة setter استقبل قيمة بنفس النوع واستخدم void إذا لن تعيد نتيجة.",
    "new Person() creates the object. setName(\"Fahad\") stores the supplied text, and getName() returns it to println. Give a getter the field's return type. Give a setter a matching parameter and use void when it returns no result."
  ],
  "package": [
    "package bookpack يحدد انتماء الملف ويأتي قبل imports وتعريف الصنف. الاسم الكامل لصنف Book هو bookpack.Book. رتّب الأصناف المتشابهة في الحزمة نفسها، واستخدم الاسم الكامل لتمييز صنفين لهما الاسم القصير نفسه.",
    "package bookpack declares the file's package and appears before imports and class declarations. A Book class has the full name bookpack.Book. Group related classes and use full names to distinguish classes sharing a short name."
  ],
  "builtin": [
    "Math من java.lang المتاحة تلقائيًا. sqrt(16) تعيد 4.0 وpow(3,4) تعيد 81.0 لأن الناتج double. java.util توفر Scanner وArrayList وDate، وjava.io توفر File وFileWriter للتعامل مع الملفات.",
    "Math belongs to automatically available java.lang. sqrt(16) returns 4.0 and pow(3,4) returns 81.0 because their result is double. java.util supplies Scanner, ArrayList and Date. java.io supplies File and FileWriter."
  ],
  "import": [
    "import java.util.Scanner يتيح الاسم القصير Scanner. new Scanner(System.in) يربطه بإدخال المستخدم، وnextInt() تقرأ عددًا. إدخال 7 يجعل n*2 يطبع 14. النجمة تستورد الأنواع المتاحة من الحزمة المحددة ولا تستورد حزمها الفرعية تلقائيًا.",
    "import java.util.Scanner enables the short name Scanner. new Scanner(System.in) reads standard input, and nextInt() reads an integer. Entering 7 makes n*2 print 14. A wildcard imports accessible types from that package, not automatically from its subpackages."
  ],
  "arraylist": [
    "ArrayList<String> تحدد قائمة نصوص، وadd تضيف في النهاية. بعد حذف الموقع 1 تبقى Apple وBanana، وsize() تعيد 2. استعمل get(0) لقراءة Apple وcontains(\"Apple\") للفحص وclear() لإفراغها، مع import java.util.ArrayList.",
    "ArrayList<String> declares a list of strings, and add appends an item. Removing index 1 leaves Apple and Banana, with size() equal to 2. get(0) reads Apple, contains(\"Apple\") checks membership, and clear() empties the list. Import java.util.ArrayList."
  ],
  "files": [
    "File يمثل مسارًا، أما FileWriter فيفتح الكتابة وقد ينشئ الملف. write ترسل النص وclose تنهي استخدام الكاتب. ضع العمليات داخل try والتقط IOException، واستورد الأنواع من java.io. لاحظ أن الإنشاء الافتراضي لكاتب الملف يستبدل محتواه القديم.",
    "File represents a path, while FileWriter opens writing and may create the file. write sends text and close releases the writer. Put operations in try, catch IOException, and import the java.io types. The default FileWriter construction overwrites existing content."
  ],
  "compile": [
    "احفظ الصنف العام BookDemo في BookDemo.java تحت الحزمة bookpack. javac يترجم إلى bytecode، وjava bookpack.BookDemo يشغل الاسم الكامل من جذر الحزم. -d . يحدد المجلد الحالي وجهة للناتج، ولا تكتب .class في أمر التشغيل.",
    "Save public BookDemo in BookDemo.java under bookpack. javac compiles to bytecode. From the package root, java bookpack.BookDemo runs the full class name. -d . sets the output directory to the current directory. Do not add .class to the run command."
  ],
  "inherit": [
    "Animal يعرّف eat، وDog extends Animal تضيف bark. اكتب السلوك المشترك في الأب والمتخصص في الابن، ثم أنشئ Dog لاستعمال الاثنين. الصنف يرث من أب مباشر واحد، وقد تكون له واجهات متعددة.",
    "Animal defines eat, and Dog extends Animal adds bark. Put shared behavior in the parent and specialized behavior in the child, then create Dog to use both. A class has one direct superclass and can implement several interfaces."
  ],
  "example1": [
    "بعد new Dog()، يبحث d.eat() في Dog ثم يجد التنفيذ المتاح في Animal فيطبع Animal eats. بعدها d.bark() يطبع Dog barks. لإنشاء مثال مشابه، عرّف الأب ثم الابن ثم استدع الدوال على كائن الابن.",
    "After new Dog(), d.eat() finds the accessible Animal implementation and prints Animal eats. d.bark() then prints Dog barks. To build a similar example, define the parent, define the child, and call methods on a child object."
  ],
  "multi": [
    "Puppy extends Dog، وDog extends Animal من المثال السابق. كائن Puppy يستطيع طلب eat وbark وplay وفق الوصول. اقرأ السلسلة من الطفل إلى الأعلى لمعرفة السلوك المتاح، واكتب كل extends للأب المباشر فقط.",
    "Puppy extends Dog, and Dog extends Animal from the previous example. A Puppy can call accessible eat, bark and play methods. Read upward through the chain to find available behavior, and name only the direct parent in each extends clause."
  ],
  "hier": [
    "Dog وCat يرثان Animal كلٌّ على حدة. كلاهما يستطيع استخدام eat المتاحة من الأب، لكن Cat لا تملك bark الخاصة بـDog. عند الرسم، ضع فرعين يخرجان من الأب لتمييزها عن سلسلة الوراثة المتتابعة.",
    "Dog and Cat separately extend Animal. Both can use the parent's accessible eat, but Cat does not gain Dog's bark. Draw two branches from one parent to distinguish this pattern from a multilevel chain."
  ],
  "instance": [
    "في d instanceof Animal نسأل عن الكائن المشار إليه، فتكون true. الفحوص الثلاثة تعطي true ثم true ثم false. instanceof تعيد boolean ويمكن استعمالها شرطًا قبل التحويل إلى نوع أخص، ونتيجتها مع null هي false. الكلب حيوان، لكن مرجع Animal قد يشير إلى نوع آخر.",
    "d instanceof Animal is true for a dog. The three checks print true, true, then false. It returns boolean and can guard a downcast. With null it returns false. A dog is an animal, but an Animal reference might hold another subtype."
  ],
  "privateinherit": [
    "private يقيّد الوصول لحقل الأب، فلا يقرأه الابن مباشرة حتى لو كان جزءًا من الكائن. final على الصنف تمنع الوراثة، وعلى الدالة تمنع overriding، وعلى المتغير تمنع إعادة الإسناد. حدد موضع الكلمة قبل توقع أثرها.",
    "private blocks direct subclass access to a parent field. final on a class prevents subclassing, on a method prevents overriding, and on a variable prevents reassignment. Identify where the modifier appears before predicting its effect."
  ],
  "override": [
    "Animal وDog لهما eat بالتوقيع نفسه، لكن التنفيذ في Dog متخصص. d.eat() تطبع Dog eats دون استدعاء نسخة الأب. اكتب @Override فوقه ليتحقق المترجم من التوقيع، وحافظ على الوصول أو وسّعه بدل تضييقه.",
    "Animal and Dog share an eat signature. d.eat() prints Dog eats using Dog’s override without automatically running the parent implementation. Add @Override so the compiler checks the signature, and preserve or widen access rather than reducing it."
  ],
  "super": [
    "super.eat() يستدعي تنفيذ الأب أولًا فتظهر Animal eats، ثم يكمل تنفيذ الابن ويطبع Dog eats. اكتب الاستدعاء في الموضع الذي تحتاج فيه سلوك الأب. ويمكن لـsuper اختيار حقل أب متاح أو استدعاء بانيه عبر super(...).",
    "super.eat() runs the parent implementation first, printing Animal eats. The child then prints Dog eats. Place the call where the parent behavior is needed. super can also select an accessible parent field or invoke its constructor through super(...)."
  ],
  "csc56-polymorphism": [
    "للتفريق في سؤال كود، اقرأ التوقيعات أولًا: اختلاف المعاملات يعني overloading ويُحسم وقت الترجمة. تطابق توقيع دالة كائن موروثة مع تنفيذ جديد يعني overriding، والتنفيذ يتبع الكائن وقت التشغيل.",
    "For a code question, inspect signatures first. Different parameter lists mean overloading, resolved at compile time. A matching inherited instance-method signature with a new implementation means overriding, dispatched using the actual object at runtime."
  ],
  "csc56-overload": [
    "Shapes فيها أربع نسخ من area. بلا وسائط تطبع الرسالة، وint واحد يستخدم صيغة الدائرة، وdouble مع double للمثلث، وint مع int للمستطيل. تتبع الأنواع في الاستدعاءات الأربعة قبل الحساب، فـ6.0 تختلف عن 6 عند اختيار النسخة.",
    "Shapes has four area overloads. No arguments prints a message, one int calculates a circle, two doubles a triangle, and two ints a rectangle. Read each argument's type before calculating: 6.0 and 6 can select different methods."
  ],
  "csc56-override": [
    "Vehicle v = new Car1() يجعل نوع المرجع Vehicle والكائن Car1. v.run() يشغّل تنفيذ Car1 المعاد تعريفه. عند الكتابة، اكتب extends ثم توقيع run نفسه ثم أنشئ كائن الابن داخل مرجع الأب لتشاهد الإرسال الديناميكي.",
    "Vehicle v = new Car1() gives a Vehicle reference to a Car1 object. v.run() dispatches to Car1's override. Write extends, keep the same run signature, and assign a child instance to a parent reference to observe dynamic dispatch."
  ],
  "csc56-inner": [
    "OuterClass.InnerClass هو اسم النوع الداخلي. new OuterClass() يصنع outer، وouter.new InnerClass() يربط inner به. total تجمع x=10 من الخارجي وy=8 من الداخلي، فينتج 18. الدالة تعيد القيمة والطباعة تظهرها.",
    "OuterClass.InnerClass names the inner type. new OuterClass() creates outer, and outer.new InnerClass() binds inner to it. total adds outer x=10 and inner y=8 to return 18, which println displays."
  ],
  "csc56-static-nested": [
    "هنا الإنشاء new OuterClass.InnerClass() لا يحتاج outer.new، لأن الداخلي static. الطباعة تعرض inner.y بقيمة 8، وstatic على الصنف لا تجعل y ساكنة. يستطيع قراءة أعضاء الخارج الساكنة، ويحتاج مرجعًا للوصول إلى حقل كائن خارجي. عند الاختيار بين الصيغتين، ابحث أولًا عن static في تعريف الداخلي.",
    "Here new OuterClass.InnerClass() needs no outer.new because the nested class is static. Printing inner.y gives 8. A static nested class does not make y static. It can access outer static members, but needs a reference for an outer instance field. Check the nested declaration for static before choosing the construction syntax."
  ],
  "csc56-abstract-class": [
    "abstract class Animal تمثل أساسًا لا تنشئه مباشرة. تقدر تجمع دوال جاهزة مثل sleep مع دوال تنتظر التنفيذ في الابن. عند الكتابة، حدد ما يشترك فيه الأبناء وما يحتاج كل ابن تنفيذه ثم أنشئ صنفًا مكتملًا.",
    "abstract class Animal is a base you cannot instantiate directly. It can combine implemented methods such as sleep with methods awaiting child implementations. Separate shared behavior from child-specific behavior, then instantiate a concrete subclass."
  ],
  "csc56-abstract-method": [
    "abstract void eat(); تنتهي بـ; بلا جسم. Dog تكمل eat فتطبع رسالتها، وترث sleep الجاهزة فتطبع Zzz. اتبع main: إنشاء Dog ثم eat ثم sleep. الابن الذي يترك دالة مجردة بلا تنفيذ يجب أن يبقى مجردًا.",
    "abstract void eat(); ends with a semicolon and has no body. Dog implements eat and inherits the completed sleep method. Follow main: create Dog, call eat, then sleep, which prints Zzz. A subclass leaving abstract methods unimplemented must remain abstract."
  ],
  "csc56-interface": [
    "interface Animal تعلن eat وsound، وDog implements Animal توفر جسم كل دالة بصلاحية public. هذه التصريحات مجردة وعامة ضمنيًا. ابدأ بالعقد، ثم طبّقه في الصنف، وبعد إنشاء Dog استدع eat وsound بالترتيب لإظهار التنفيذين.",
    "interface Animal declares eat and sound. Dog implements Animal provides each body with public access. These declarations are implicitly public and abstract. Declare the contract, implement it, create Dog, then call eat and sound in order."
  ],
  "csc56-multiple-interfaces": [
    "Animal تطلب eat وDog هنا واجهة تطلب sound. Puppy implements Animal, Dog تجمعهما بفاصلة، ثم توفّر الدالتين public. عند الحل، اجمع أسماء الدوال المطلوبة من الواجهتين قبل كتابة الصنف حتى لا تنسى التزامًا.",
    "Animal requires eat, and Dog here is an interface requiring sound. Puppy implements Animal, Dog lists both with a comma and supplies both public methods. Collect all required methods before writing the class so no requirement is missed."
  ],
  "csc56-interface-extension": [
    "interface Dog extends Animal ترث eat وتضيف sound، لذلك Puppy implements Dog تنفذ الاثنين. ابدأ من واجهة الابن واجمع متطلباتها ومتطلبات الأمهات، حتى لو كتب الصنف اسم واجهة واحدة فقط.",
    "interface Dog extends Animal inherits eat and adds sound. Puppy implements Dog therefore implements both. Start at the child interface and collect its own and inherited requirements, even when the class names just one interface."
  ],
  "csc56-multiple-extension": [
    "Dog extends Animal, Mammals تجمع eat وsound وتضيف sleep. Puppy implements Dog توفر الدوال الثلاث public، ثم main تستدعيها بالترتيب. الواجهة توسّع واجهات بـextends، بينما الصنف يلتزم بها بـimplements.",
    "Dog extends Animal, Mammals combines eat and sound and adds sleep. Puppy implements Dog supplies all three public methods, then main calls them in order. An interface extends interfaces, while a class implements them."
  ],
  "csc56-default-methods": [
    "eat تصريح بلا جسم، أما default void sound() فلها تنفيذ داخل الواجهة. Dog تحتاج تنفيذ eat وتستطيع وراثة sound أو إعادة تعريفها. main تطبع رسالة eat من Dog ثم رسالة sound الجاهزة من Animal.",
    "eat is a bodyless declaration, while default void sound() has an interface implementation. Dog must implement eat and may inherit or override sound. main prints Dog's eat message followed by Animal's ready-made sound message."
  ],
  "csc56-contracts-review": [
    "عند بناء الحل، اختر كلاسًا مجردًا لأساس مشترك يجمع حالة وسلوكًا، أو واجهة لوصف قدرة تلتزم بها أنواع مختلفة. الواجهات تدعم عدة عقود واستبدال التطبيقات للاختبار، والتجريد يخفي تفاصيل التنفيذ عن المستعمل.",
    "When designing, choose an abstract class for a shared base of state and behavior, or an interface for a capability different types promise. Interfaces support multiple contracts and replacement implementations for testing. Abstraction hides implementation details from the user."
  ]
};
const codeContexts={
  "class": [
    "تعريف Student خارج Main، والأسطر بعد تعليق Inside main توضع داخل main.",
    "Place Student outside Main; put statements after the Inside main comment inside main."
  ],
  "creation": [
    "داخل main، بعد تعريف Student من الدرس السابق.",
    "Inside main, using Student from the previous lesson."
  ],
  "fields": [
    "تعريف Test خارج Main، والأسطر بعد التعليق داخل main.",
    "Define Test outside Main; statements after the comment belong inside main."
  ],
  "static": [
    "تعريف Test خارج Main، وأسطر الاستدعاء داخل main.",
    "Define Test outside Main and put the calls inside main."
  ],
  "access": [
    "هذا تعريف Person فقط. أنشئ Person p داخل main قبل قراءة p.name.",
    "This is the Person declaration. Create Person p inside main before reading p.name."
  ],
  "this": [
    "ضع تعريف Student خارج Main. جرّبه من main بإنشاء new Student(20).",
    "Place Student outside Main; test it from main with new Student(20)."
  ],
  "params": [
    "ضع تعريف show داخل Main وخارج main، وضع الاستدعاء show داخل main.",
    "Declare show inside Main but outside main; put the show call inside main."
  ],
  "return": [
    "عرّف calc داخل Main وخارج main، وضع الطباعة الأخيرة داخل main.",
    "Declare calc inside Main but outside main; put the final print inside main."
  ],
  "overload": [
    "تعريفا add داخل Main وخارج main، واستدعاءاتهما داخل main.",
    "Declare both add overloads in Main outside main; place their calls inside main."
  ],
  "scope": [
    "هذا المقطع داخل main. أبقِ سطر الخطأ معلّقًا إذا أردت تشغيل النسخة الصحيحة.",
    "Place this fragment inside main. Keep the invalid line commented to run the valid version."
  ],
  "encap": [
    "هذا تعريف Person الذي سنستعمله في الدرس التالي. ضعه خارج Main.",
    "This declares Person for use in the next lesson. Place it outside Main."
  ],
  "getset": [
    "داخل main مع تعريف Person في درس التغليف.",
    "Inside main, using Person from the encapsulation lesson."
  ],
  "package": [
    "تعليمة package في أول ملف المصدر، قبل الاستيراد وتعريف الصنف.",
    "The package declaration goes at the top of the source file, before imports and classes."
  ],
  "builtin": [
    "داخل main، ولا تحتاج import لـMath.",
    "Inside main; Math needs no explicit import."
  ],
  "import": [
    "import أعلى الملف، وبقية المقطع بعد التعليق داخل main.",
    "Put import at the file top and the statements after the comment inside main."
  ],
  "arraylist": [
    "أضف import java.util.ArrayList أعلى الملف، والمقطع داخل main.",
    "Add import java.util.ArrayList at the file top and put this fragment inside main."
  ],
  "files": [
    "أضف استيراد java.io.FileWriter وjava.io.IOException أعلى الملف، والمقطع داخل main.",
    "Import java.io.FileWriter and java.io.IOException at the file top and put the fragment inside main."
  ],
  "compile": [
    "هذه أوامر الطرفية بعد حفظ ملفات الحزمة، وليست تعليمات داخل main.",
    "Run these commands in a terminal after saving the package files; they do not go inside main."
  ],
  "inherit": [
    "عرّف Animal وDog خارج Main، ثم استخدمهما من main في الدرس التالي.",
    "Declare Animal and Dog outside Main, then use them from main in the next lesson."
  ],
  "example1": [
    "داخل main مع Animal وDog من درس الوراثة.",
    "Inside main, using Animal and Dog from the inheritance lesson."
  ],
  "multi": [
    "هذا مثال مستقل: استعمل Animal من درس الوراثة، ثم Dog وPuppy هنا خارج Main.",
    "This is an independent example. Use Animal from the inheritance lesson, then declare this Dog and Puppy outside Main."
  ],
  "hier": [
    "خارج Main مع تعريف Animal من درس الوراثة. لا تجمع أصناف Dog المتكررة من أمثلة مختلفة.",
    "Outside Main, using Animal from the inheritance lesson. Do not combine duplicate Dog declarations from independent examples."
  ],
  "instance": [
    "داخل main مع Animal وDog من درس الوراثة.",
    "Inside main, using Animal and Dog from the inheritance lesson."
  ],
  "privateinherit": [
    "تعريف صنف خارج Main. السطر المعلّق يوضح خطأ ترجمة عند إزالة التعليق.",
    "A class declaration outside Main. Uncommenting the marked line demonstrates a compilation error."
  ],
  "override": [
    "عرّف Animal من درس الوراثة، ثم Dog هنا خارج Main، والاستدعاءات بعد التعليق داخل main.",
    "Use Animal from the inheritance lesson and define this Dog outside Main; the calls after the comment belong inside main."
  ],
  "super": [
    "عرّف Animal من درس الوراثة وDog هنا خارج Main، ثم داخل main أنشئ Dog واستدع eat.",
    "Use Animal from the inheritance lesson and define this Dog outside Main, then create Dog and call eat inside main."
  ]
};
const heading=(text,en)=>({type:'heading',text,en});
const paragraph=(text,en)=>({type:'paragraph',text,en});
for(const lesson of course.lessons){
 const walk=walkthroughs[lesson.id];
 if(!walk)continue;
 const short=window.MarjaaLessonExplanations.csc2302[lesson.id];
 lesson.teachingBlocks=[
  paragraph(short[0],short[1]),
  ...((lesson.code||lesson.exampleCode)?[heading('الكود','Code')]:[]),
  ...(codeContexts[lesson.id]?[paragraph(...codeContexts[lesson.id])]:[]),
  ...(lesson.code?[{type:'code',text:lesson.code}]:[]),
  ...(lesson.exampleCode?[{type:'code',text:lesson.exampleCode}]:[]),
  heading('كيف تقرأه وتكتب مثله','Read It and Write a Similar Solution'),
  paragraph(walk[0],walk[1]),
  ...((lesson.tip&&lesson.id!=='oop')?[paragraph(lesson.tip,lesson.tipEn)]:[]),
  ...(lesson.readingBlocks||[])
 ];
}
course.teachingStyle='java-complete';
course.reviewNote='شرح المحاضرات الثماني وتمارينها، مع توضيح الجديد في الكود وتتبع التنفيذ. التدريبات للتعلم والمراجعة.';
course.reviewNoteEn='Eight lectures and their practical work, with new syntax explained and execution traced. Exercises support learning and revision.';
const oop=course.lessons.find(l=>l.id==='oop');
oop.teachingBlocks=[
 paragraph('نعرّف بيانات الطالب وأفعاله في قالب، ثم نستعمله لإنشاء طلاب. هذا البرنامج نقطة بداية كاملة: احفظه باسم Main.java وشغّله، ثم استخدم جسم main للمقاطع القصيرة في بقية الدروس.','Define a student’s data and actions in a template, then create students from it. Save this complete starter as Main.java and run it. Later short fragments belong inside main unless their context says otherwise.'),
 {type:'code',text:'public class Main {\n    public static void main(String[] args) {\n        int mark = 90;\n        System.out.println(mark);\n    }\n}'},
 paragraph('public تعني إتاحة الوصول، وclass تعرف الصنف، وMain اسمه ويطابق اسم الملف هنا. main نقطة البداية، وstatic تسمح بتشغيلها دون إنشاء Main، وvoid تعني أنها لا تعيد قيمة. String[] args تستقبل وسيطات التشغيل وسنفهم [] في درس المصفوفات.','public grants access, class declares a class, and Main is its name, matching the filename here. main is the entry point; static allows calling it without a Main instance, and void means no return value. String[] args holds command-line arguments; array brackets are explained in the arrays chapter.'),
 paragraph('داخل main، int نوع عدد صحيح وmark اسم اخترناه. = تخزن 90، و; تنهي التعليمة. {} تحدد حدود الصنف والدالة. System.out.println تطبع القيمة 90 في سطر. تبدأ الشفرة من main، والتعريف وحده لا يستدعي الدوال الأخرى.','Inside main, int is an integer type and mark is our variable name. = assigns 90 and ; ends the statement. Braces delimit class and method bodies. System.out.println prints 90 on a line. Execution begins at main; declaring other methods does not call them.'),
 paragraph('للبناء من البداية، اكتب هيكل الصنف وmain، ثم المدخلات والحساب فالطباعة داخلها. الأنواع int وdouble وString تحدد ما تخزنه. المقاطع التي تعرّف دوال أو أصنافًا مكانها خارج جسم main.','To build a program, start with the class and main, then write input, computation and output inside main. int, double and String specify stored values. Method and class declarations belong outside the main body.')
];
})();
