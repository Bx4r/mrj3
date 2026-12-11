/* Existing course content extracted without changing stable IDs. */
window.COURSE={
  "version": 1,
  "title": "Computer Programming 1",
  "chapters": [
    {
      "id": 1,
      "title": "الكلاسات والكائنات",
      "en": "Classes & Objects",
      "desc": "افهم القالب والكائن، الحقول والدوال، ومعدّلات الوصول.",
      "minutes": 10,
      "source": "Lecture_01 -S.pdf"
    },
    {
      "id": 2,
      "title": "الدوال والتغليف",
      "en": "Methods & Encapsulation",
      "desc": "المعاملات، الإرجاع، نطاق المتغير وحماية البيانات.",
      "minutes": 12,
      "source": "lecture_02 -S.pdf"
    },
    {
      "id": 3,
      "title": "الحزم وأدوات Java",
      "en": "Packages & Utilities",
      "desc": "تنظيم الكود، القوائم، الملفات والحزم الجاهزة.",
      "minutes": 10,
      "source": "Lecture_03- S 2.pdf"
    },
    {
      "id": 4,
      "title": "الوراثة",
      "en": "Inheritance",
      "desc": "الأب والابن، تعدد المستويات، فحص النوع و overriding.",
      "minutes": 18,
      "source": "Lecture_04 -S.pdf",
      "priority": true
    }
  ],
  "lessons": [
    {
      "id": "oop",
      "ch": 1,
      "title": "فكرة البرمجة الكائنية",
      "en": "Object-Oriented Programming",
      "definition": "A methodology to design a program using classes and objects.",
      "body": "بدل أن نكتب كل البرنامج كخطوات متفرقة، نجمع البيانات والعمليات المرتبطة ببعضها في قالب واحد. مثلًا: الطالب له اسم ودرجة، وله عملية تعرض بياناته.",
      "code": "",
      "tip": "احفظ التعريف الإنجليزي في المربع المنفصل، وافهم الفكرة بالعربي أولًا.",
      "simple": "البرنامج مثل مجموعة أشياء، لكل شيء بيانات وأفعال.",
      "steps": [
        "حدّد الشيء الذي يمثله البرنامج: طالب أو سيارة مثلًا.",
        "حدّد بياناته: اسم الطالب ودرجته.",
        "حدّد أفعاله: عرض البيانات أو تعديل الدرجة."
      ],
      "definitionEn": "A method of designing programs using classes and objects.",
      "definitionAr": "أسلوب لتصميم البرامج باستخدام الكلاسات والكائنات.",
      "terms": [
        [
          "Object-Oriented Programming",
          "البرمجة الكائنية"
        ],
        [
          "Procedural Programming",
          "البرمجة الإجرائية"
        ],
        [
          "Class",
          "الكلاس"
        ],
        [
          "Object",
          "الكائن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "class",
      "ch": 1,
      "title": "القالب والكائن",
      "en": "Class & Object",
      "definition": "A class is a blueprint for objects. An object is an instance of a class.",
      "body": "تخيّل نموذج بيانات طالب فارغًا. هذا هو القالب. عندما تنشئ نسخة وتملؤها ببيانات فهد، يصبح عندك الكائن يمثل فهد. ويمكن إنشاء نسخة أخرى لطالب آخر.",
      "code": "class Student {\n    String name;\n    int mark;\n    void display() {\n        System.out.println(name);\n    }\n}\n// Inside main:\nStudent s = new Student();\ns.name = \"Fahad\";\ns.display(); // Fahad",
      "tip": "الحقول هي البيانات، والدوال هي العمليات التي تتعامل معها.",
      "simple": "الكلاس قالب، والكائن نسخة صنعتها من هذا القالب.",
      "steps": [
        "أول جزء من المثال يحدد قالب الطالب: الحقول للاسم والدرجة، ودالة لعرض الاسم.",
        "بعد ذلك ننشئ الكائن من القالب.",
        "نضع اسم فهد في الحقل الاسم، ثم نستدعي دالة العرض فتطبع الاسم."
      ],
      "definitionEn": "A class is a blueprint for creating objects; an object is an instance of a class.",
      "definitionAr": "الكلاس قالب لإنشاء الكائنات؛ والكائن نسخة فعلية من الكلاس.",
      "terms": [
        [
          "Class",
          "الكلاس"
        ],
        [
          "Object",
          "الكائن"
        ],
        [
          "Fields",
          "الحقول"
        ],
        [
          "Methods",
          "الدوال"
        ],
        [
          "new",
          "إنشاء كائن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "creation",
      "ch": 1,
      "title": "إنشاء الكائن",
      "en": "Object Creation",
      "definition": "Object creation involves declaration, instantiation and initialization.",
      "body": "السطر في المثال يعرّف مرجعًا للالكائن، ثم ينشئ الكائن، ثم يستدعي الباني لتهيئته. هذه هي الخطوات الثلاث التي تذكرها المحاضرة.",
      "code": "Student s = new Student();",
      "tip": "ترتيب الحفظ: إعلان المتغير ← إنشاء الكائن ← تهيئته. الباني اسمه نفس اسم الكلاس، وليس له نوع إرجاع.",
      "simple": "إنشاء الكائن يعني تجهيز نسخة فعلية يمكن استخدامها.",
      "steps": [
        "في بداية السطر نحدد نوع المتغير واسمه.",
        "الكلمة الخاصة بالإنشاء تصنع الكائن جديدًا.",
        "الاسم الذي يليه قوسان هو استدعاء الباني لتهيئة الكائن."
      ],
      "definitionEn": "Object creation involves declaration, instantiation, and initialization.",
      "definitionAr": "إنشاء الكائن يمر بإعلان المتغير، ثم إنشاء الكائن، ثم تهيئته.",
      "terms": [
        [
          "Declaration",
          "إعلان المتغير"
        ],
        [
          "Instantiation",
          "إنشاء الكائن"
        ],
        [
          "Initialization",
          "تهيئة الكائن"
        ],
        [
          "Constructor",
          "الباني"
        ],
        [
          "new",
          "إنشاء كائن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "fields",
      "ch": 1,
      "title": "الحقول الكائن والثوابت",
      "en": "Fields & final",
      "definition": "Fields hold object data. A final variable cannot be reassigned after initialization.",
      "body": "عند إنشاء الكائنات منفصلين، فإن تعديل قيمة الحقل في أحدهما لا يغيّر الحقل نفسه في الآخر، ما دام الحقل غير مشترك بين الكائنات.",
      "code": "class Test { int x = 10; }\n// Inside main:\nTest a = new Test();\nTest b = new Test();\nb.x = 20;\nSystem.out.println(a.x); // 10\nSystem.out.println(b.x); // 20",
      "tip": "الكلمة نهائية تمنع إعادة تعيين المتغير بعد تهيئته.",
      "simple": "كل الكائن مستقل له بياناته الخاصة.",
      "steps": [
        "ننشئ الكائنات؛ قيمة الحقل في كل واحد منهما عشرة.",
        "نغيّر قيمة الحقل في الكائن الثاني إلى عشرين.",
        "عند الطباعة تظهر عشرة للالكائن الأول، ثم عشرون للثاني."
      ],
      "definitionEn": "Fields store object data. A final variable cannot be reassigned after initialization.",
      "definitionAr": "الحقول تخزّن بيانات الكائن. والمتغير النهائي لا يمكن إعادة تعيينه بعد تهيئته.",
      "terms": [
        [
          "Fields",
          "الحقول"
        ],
        [
          "Object",
          "الكائن"
        ],
        [
          "static",
          "ساكنة"
        ],
        [
          "final",
          "نهائية"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "static",
      "ch": 1,
      "title": "ساكنة وعامة والدالة الرئيسية",
      "en": "Static methods",
      "definition": "A static method can be called without creating an object.",
      "body": "معدّل الوصول شيء، وارتباط الدالة بالكلاس أو بالكائن شيء آخر. الدالة الساكنة تُستدعى دون إنشاء الكائن. أما الدالة غير الساكنة فتُستدعى على الكائن.",
      "code": "class Test {\n    static void first() { System.out.println(\"A\"); }\n    public void second() { System.out.println(\"B\"); }\n}\n// Inside main:\nTest.first();\nTest t = new Test();\nt.second();",
      "tip": "عامة تحدد الوصول. ساكنة تعني أن الدالة تابعة للكلاس. قد تجتمع الكلمتان في دالة واحدة.",
      "simple": "هناك سؤالان مختلفان: هل أستطيع الوصول للدالة؟ وهل أحتاج الكائن؟",
      "steps": [
        "استدعاء الدالة الأولى يتم عن طريق اسم الكلاس، دون إنشاء الكائن.",
        "لاستدعاء الدالة الثانية ننشئ الكائن أولًا.",
        "يُطبع الحرف الأول، ثم الحرف الثاني، حسب ترتيب الاستدعاء."
      ],
      "definitionEn": "A static method can be called without creating an object of the class.",
      "definitionAr": "الدالة الساكنة يمكن استدعاؤها دون إنشاء كائن من الكلاس.",
      "terms": [
        [
          "Method",
          "الدالة"
        ],
        [
          "static",
          "ساكنة"
        ],
        [
          "public",
          "عامة"
        ],
        [
          "void",
          "دون قيمة معادة"
        ],
        [
          "main",
          "الدالة الرئيسية"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "access",
      "ch": 1,
      "title": "معدّلات الوصول",
      "en": "Access Modifiers",
      "definition": "Access modifiers control where classes and members can be accessed.",
      "body": "تخيّل لكل الحقل بابًا. قد يكون الباب مفتوحًا للجميع، أو داخل الكلاس فقط، أو داخل الحزمة، أو متاحًا أيضًا للكلاسات الوارثة وفق قواعد الوصول.",
      "code": "class Person {\n    public String name = \"John\";\n    private int age = 30;\n}\n// From another class:\n// p.name is accessible; p.age is not.",
      "tip": "خاصة داخل الكلاس فقط. عامة للجميع. افتراضية داخل الحزمة. محمية داخل الحزمة وللوارثين وفق قواعد الوصول.",
      "simple": "معدّل الوصول تحدد من يُسمح له باستخدام الحقل أو الدالة.",
      "steps": [
        "الاسم في المثال عام؛ يمكن لكلاس آخر قراءته.",
        "العمر خاص؛ لا يمكن لكلاس آخر قراءته مباشرة.",
        "لا تتوقع ناتجًا من برنامج يحاول الوصول غير المسموح؛ يحدث خطأ ترجمة."
      ],
      "definitionEn": "Access modifiers determine where classes and their members can be accessed.",
      "definitionAr": "معدّلات الوصول تحدد الأماكن المسموح منها باستخدام الكلاسات وأعضائها.",
      "terms": [
        [
          "Access Modifiers",
          "معدّلات الوصول"
        ],
        [
          "public",
          "عامة"
        ],
        [
          "private",
          "خاصة"
        ],
        [
          "default",
          "افتراضية"
        ],
        [
          "protected",
          "محمية"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "this",
      "ch": 1,
      "title": "الكائن الحالي",
      "en": "this",
      "definition": "The this keyword refers to the current object.",
      "body": "أحيانًا يكون اسم الحقل هو نفسه اسم المعامل المرسل إلى الدالة أو الباني. نحتاج التمييز بين المكان الذي سنحفظ فيه القيمة، والقيمة التي وصلت إلينا.",
      "code": "class Student {\n    int age;\n    Student(int age) {\n        this.age = age;\n    }\n}",
      "tip": "الكائن الحالي تشير إلى الكائن الحالي. ليست هي الكلمة المستخدمة لاستدعاء نسخة الأب.",
      "simple": "نستخدم هذه الكلمة لنقول: أقصد الحقل هذا الكائن.",
      "steps": [
        "يسار علامة المساواة هو الحقل الكائن.",
        "يمين علامة المساواة هو المعامل الذي وصل للباني.",
        "ينسخ السطر قيمة المعامل إلى الحقل الكائن."
      ],
      "definitionEn": "The this keyword refers to the current object and helps distinguish its fields from parameters with the same name.",
      "definitionAr": "كلمة تشير إلى الكائن الحالي، وتساعد على تمييز حقوله عن المعاملات المتشابهة في الاسم.",
      "terms": [
        [
          "this",
          "الكائن الحالي"
        ],
        [
          "Field",
          "الحقل"
        ],
        [
          "Parameter",
          "المعامل"
        ],
        [
          "Constructor",
          "الباني"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "params",
      "ch": 2,
      "title": "المعاملات والقيم المرسلة",
      "en": "Parameters & Arguments",
      "definition": "Parameters are variables in a method definition; arguments are actual values passed in a call.",
      "body": "عندما نعرّف دالة عرض طالب، نحدد أنها تحتاج اسمًا وعمرًا. وعندما نستدعيها نرسل اسمًا وعمرًا فعليين.",
      "code": "static void show(String name, int age) {\n    System.out.println(name + \" \" + age);\n}\nshow(\"Ahmed\", 20); // Ahmed 20",
      "tip": "المعاملات في تعريف الدالة. القيم المرسلة في الاستدعاء. يجب أن يناسب ترتيب القيم وأنواعها تعريف الدالة.",
      "simple": "المعامل مكان يستقبل قيمة؛ والقيمة المرسلة تملأ هذا المكان.",
      "steps": [
        "في تعريف الدالة يوجد مكان للاسم، ومكان للعمر.",
        "عند الاستدعاء أرسلنا اسم أحمد والعدد عشرين.",
        "تستقبل الدالة القيم بالترتيب وتطبعها."
      ],
      "definitionEn": "Parameters are variables in a method definition that receive values; arguments are the actual values passed in a call.",
      "definitionAr": "المعاملات متغيرات في تعريف الدالة تستقبل القيم؛ أما القيم المرسلة فهي القيم الفعلية عند الاستدعاء.",
      "terms": [
        [
          "Parameters",
          "المعاملات"
        ],
        [
          "Arguments",
          "القيم المرسلة"
        ],
        [
          "Method",
          "الدالة"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "return",
      "ch": 2,
      "title": "الإرجاع ليس الطباعة",
      "en": "Return Values",
      "definition": "The return statement sends a value back to the caller and ends the method execution.",
      "body": "قد تحسب الدالة قيمة ثم تسلمها إلى المكان الذي استدعاها. هذا المكان يمكنه طباعتها أو تخزينها أو تجاهلها. أما أمر الطباعة فهو الذي يُظهر شيئًا على الشاشة.",
      "code": "static int calc(int x) {\n    System.out.println(\"Hello\");\n    return x + 1;\n}\nSystem.out.println(calc(4));\n// Hello\n// 5",
      "tip": "إذا استدعيت الدالة وحدها في هذا المثال ستظهر رسالة الترحيب فقط. لا تظهر القيمة المعادة إلا إذا طبعتها.",
      "simple": "إرجاع النتيجة لا يعني طباعتها.",
      "steps": [
        "ندخل الدالة أولًا؛ فتطبع رسالة الترحيب.",
        "تضيف الدالة واحدًا إلى العدد أربعة، ثم تُرجع خمسة.",
        "تستقبل الطباعة الخارجية القيمة خمسة، فتطبعها في سطر جديد."
      ],
      "definitionEn": "The return statement sends a value back to the caller and ends method execution. Returning does not mean printing.",
      "definitionAr": "تعليمة تعيد قيمة إلى موضع الاستدعاء وتنهي تنفيذ الدالة. الإرجاع لا يعني الطباعة.",
      "terms": [
        [
          "return",
          "إرجاع القيمة"
        ],
        [
          "void",
          "دون قيمة معادة"
        ],
        [
          "Return type",
          "نوع الإرجاع"
        ],
        [
          "Return value",
          "القيمة المعادة"
        ],
        [
          "println",
          "طباعة سطر"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "overload",
      "ch": 2,
      "title": "نفس الاسم ومدخلات مختلفة",
      "en": "Method Overloading",
      "definition": "Multiple methods have the same name but different parameter lists.",
      "body": "يمكن أن نكتب أكثر من دالة بالاسم نفسه إذا اختلفت قائمة المعاملات. مثلًا: نسخة تجمع عددين صحيحين، ونسخة تجمع عددين عشريين.",
      "code": "static int add(int a, int b) { return a+b; }\nstatic double add(double a, double b) { return a+b; }\nSystem.out.println(add(2,3)); // 5\nSystem.out.println(add(2.5,3.0)); // 5.5",
      "tip": "تغيير نوع الإرجاع وحده لا يكفي. الاختلاف يكون في عدد المعاملات أو أنواعها أو ترتيب أنواعها.",
      "simple": "نفس اسم الدالة، لكن مدخلات مختلفة.",
      "steps": [
        "الاستدعاء الأول يرسل عددين صحيحين، فتعمل النسخة الأولى.",
        "الاستدعاء الثاني يرسل عددين عشريين، فتعمل النسخة الثانية.",
        "نطبع النتيجة التي تعيدها كل نسخة."
      ],
      "definitionEn": "Defining multiple methods with the same name but different parameter lists.",
      "definitionAr": "تعريف عدة دوال بالاسم نفسه، مع اختلاف قائمة المعاملات.",
      "terms": [
        [
          "Overloading",
          "التحميل الزائد"
        ],
        [
          "Parameters",
          "المعاملات"
        ],
        [
          "Return type",
          "نوع الإرجاع"
        ],
        [
          "Overriding",
          "إعادة التعريف"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "scope",
      "ch": 2,
      "title": "أين يعيش المتغير؟",
      "en": "Variable Scope",
      "definition": "Scope is the region where a variable can be accessed.",
      "body": "المتغير الذي تعرّفه داخل دالة أو كتلة لا يصبح متاحًا في كل البرنامج. موقع تعريفه والأقواس المحيطة به يحددان نطاقه.",
      "code": "int x = 10;\nif (x > 0) {\n    int y = 5;\n    System.out.println(x+y);\n}\n// System.out.println(y); // Error",
      "tip": "إذا أضفت سطرًا يستخدم المتغير خارج نطاقه، فالبرنامج لا يترجم. لا تكتب ناتج الأسطر السابقة على أنه ناتج تشغيل.",
      "simple": "كل المتغير له منطقة يُسمح باستخدامه داخلها.",
      "steps": [
        "المتغير الأول مُعرّف قبل كتلة الشرط، ولذلك يمكن استخدامه داخلها.",
        "المتغير الثاني مُعرّف داخل كتلة الشرط فقط.",
        "بعد إغلاق كتلة الشرط لا يمكن استخدام المتغير الثاني."
      ],
      "definitionEn": "The part of a program where a variable can be used.",
      "definitionAr": "الجزء من البرنامج الذي يُسمح داخله باستخدام المتغير.",
      "terms": [
        [
          "Scope",
          "النطاق"
        ],
        [
          "Variables",
          "المتغيرات"
        ],
        [
          "Fields",
          "الحقول"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "encap",
      "ch": 2,
      "title": "حماية البيانات",
      "en": "Encapsulation",
      "definition": "Encapsulation hides data using private fields and public access methods.",
      "body": "بدل السماح لأي كلاس بتغيير البيانات كيفما شاء، نجعل الحقول خاصة. ثم نوفر دوال لقراءتها وتعديلها. يمكن لدالة التعديل أن ترفض قيمة غير مناسبة.",
      "code": "class Person {\n    private String name;\n    public String getName() { return name; }\n    public void setName(String name) { this.name=name; }\n}",
      "tip": "الفائدة: التحكم، وحماية البيانات، ومرونة تعديل البرنامج. الحقل يظل خاصًا حتى مع وجود دالة عامة لقراءته.",
      "simple": "نحمي البيانات من التعديل المباشر، ونفتح لها طريقًا نتحكم فيه.",
      "steps": [
        "نجعل الحقل الاسم خاصًا.",
        "نكتب دالة عامة ترجع الاسم للقراءة.",
        "نكتب دالة عامة تستقبل الاسم الجديد وتضعه في الحقل."
      ],
      "definitionEn": "Hiding data using private fields, with public methods that control access and modification.",
      "definitionAr": "إخفاء البيانات باستخدام حقول خاصة، مع دوال عامة تتحكم في الوصول إليها وتعديلها.",
      "terms": [
        [
          "Encapsulation",
          "التغليف"
        ],
        [
          "private",
          "خاصة"
        ],
        [
          "public",
          "عامة"
        ],
        [
          "Getter",
          "دالة القراءة"
        ],
        [
          "Setter",
          "دالة التعيين"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "getset",
      "ch": 2,
      "title": "القراءة والكتابة",
      "en": "Getters & Setters",
      "definition": "A getter returns a field value; a setter assigns or updates it.",
      "body": "دالة القراءة تعيد قيمة الحقل. دالة التعيين تستقبل قيمة جديدة وتحفظها فيه. وجود دالة قراءة فقط يتيح القراءة دون التعديل من خلالها.",
      "code": "Person p = new Person();\np.setName(\"Fahad\");\nSystem.out.println(p.getName()); // Fahad",
      "tip": "دالة القراءة للقراءة. دالة التعيين للتعيين. دالة القراءة غالبًا بلا المعاملات، ودالة التعيين غالبًا لا تعيد قيمة.",
      "simple": "دالة تقرأ، ودالة تكتب.",
      "steps": [
        "ننشئ الكائن.",
        "نرسل اسم فهد إلى دالة التعيين.",
        "نستدعي دالة القراءة داخل الطباعة، فتظهر القيمة التي خزّناها."
      ],
      "definitionEn": "A getter returns a field value; a setter assigns or changes it.",
      "definitionAr": "دالة القراءة تعيد قيمة الحقل، ودالة التعيين تضع فيه قيمة أو تعدّل قيمته.",
      "terms": [
        [
          "Getter",
          "دالة القراءة"
        ],
        [
          "Setter",
          "دالة التعيين"
        ],
        [
          "Read-only",
          "للقراءة فقط"
        ],
        [
          "Write-only",
          "للكتابة فقط"
        ],
        [
          "Field",
          "الحقل"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "package",
      "ch": 3,
      "title": "تنظيم الكلاسات",
      "en": "Package",
      "definition": "A package is a namespace that organizes related classes and interfaces.",
      "body": "مثلما تضع ملفات المادة في مجلد، تجمع الحزمة كلاسات وواجهات مرتبطة ببعضها. تساعدك في ترتيب المشروع وتجنب تعارض الأسماء.",
      "code": "package bookpack;\n// This file belongs to bookpack.",
      "tip": "الحزم الجاهزة تأتي مع أدوات تطوير اللغة. والحزم التي ينشئها المبرمج ينشئها المبرمج.",
      "simple": "الحزمة تجمع الأشياء المرتبطة في مكان منظم.",
      "steps": [
        "نحدد اسم الحزمة في أعلى الملف.",
        "الكلاسات في هذا الملف تصبح ضمن مساحة أسماء تلك الحزمة.",
        "يمكن أن يوجد اسم كلاس مماثل في الحزمة أخرى دون تطابق الاسم الكامل."
      ],
      "definitionEn": "A namespace organizing a group of related classes and interfaces.",
      "definitionAr": "مساحة أسماء تنظم مجموعة من الكلاسات والواجهات المرتبطة ببعضها.",
      "terms": [
        [
          "Package",
          "الحزمة"
        ],
        [
          "Built-in Packages",
          "الحزم الجاهزة"
        ],
        [
          "User-defined Packages",
          "الحزم التي ينشئها المبرمج"
        ],
        [
          "Class",
          "الكلاس"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "builtin",
      "ch": 3,
      "title": "الحزم الثلاث الأساسية",
      "en": "Built-in Packages",
      "definition": "java.lang contains core classes; java.util provides utilities; java.io handles file input/output.",
      "body": "الحزمة الأساسية تضم النصوص والرياضيات والنظام. الحزمة الأدوات تضم الإدخال والقوائم والتاريخ. الحزمة الملفات تضم أدوات قراءة الملفات والكتابة إليها.",
      "code": "System.out.println(Math.sqrt(16)); // 4.0\nSystem.out.println(Math.pow(3,4));  // 81.0",
      "tip": "الحزمة الأساسية: نص, أدوات الرياضيات, أدوات النظام, الكائن. حزمة الأدوات: قارئ المدخلات, القائمة المتغيرة, التاريخ. حزمة الملفات: تمثيل مسار الملف, كاتب الملفات. الحزمة الأساسية تُستورد تلقائيًا.",
      "simple": "احفظ مكان الأدوات التي تستخدمها.",
      "steps": [
        "المثال الأول يحسب الجذر التربيعي للعدد ستة عشر، فينتج أربعة.",
        "المثال الثاني يحسب ثلاثة مرفوعة للأس أربعة، فينتج واحد وثمانون.",
        "الناتجان يظهران بصيغة عشرية لأن الدوال تعيدان عددًا عشريًا."
      ],
      "definitionEn": "Built-in packages provide core language classes, utilities, and file input/output tools.",
      "definitionAr": "حزم جاهزة تضم أدوات اللغة الأساسية، والأدوات المساعدة، وأدوات إدخال الملفات وإخراجها.",
      "terms": [
        [
          "java.lang",
          "الحزمة الأساسية"
        ],
        [
          "java.util",
          "حزمة الأدوات"
        ],
        [
          "java.io",
          "حزمة الملفات"
        ],
        [
          "String",
          "نص"
        ],
        [
          "Math",
          "أدوات الرياضيات"
        ],
        [
          "System",
          "أدوات النظام"
        ],
        [
          "Object",
          "الكائن"
        ],
        [
          "Scanner",
          "قارئ المدخلات"
        ],
        [
          "ArrayList",
          "القائمة المتغيرة"
        ],
        [
          "Date",
          "التاريخ"
        ],
        [
          "File",
          "تمثيل مسار الملف"
        ],
        [
          "FileWriter",
          "كاتب الملفات"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "import",
      "ch": 3,
      "title": "الاستيراد والإدخال",
      "en": "import & Scanner",
      "definition": "The import statement makes a class available by its simple name.",
      "body": "إذا أردنا أداة إدخال موجودة في الحزمة أخرى، نكتب عبارة استيراد ثم نستخدمها. ويمكن استيراد كلاس محدد أو استخدام النجمة للكلاسات المتاحة في الحزمة.",
      "code": "import java.util.Scanner;\n// Inside main:\nScanner input = new Scanner(System.in);\nint n = input.nextInt();\nSystem.out.println(n*2);",
      "tip": "استيراد للاستخدام من الحزمة. تعريف الحزمة لتحديد الحزمة التي ينتمي إليها الملف.",
      "simple": "الاستيراد يتيح استخدام الكلاس باسمه المختصر.",
      "steps": [
        "نستورد كلاس قراءة المدخلات.",
        "ننشئ قارئًا يأخذ القيم من إدخال المستخدم.",
        "نقرأ عددًا صحيحًا، ثم نطبع ضعفه. إذا أدخلت سبعة يظهر أربعة عشر."
      ],
      "definitionEn": "A statement that allows a class from another package to be used by its simple name.",
      "definitionAr": "تعليمة تتيح استخدام كلاس من حزمة أخرى باسمه البسيط.",
      "terms": [
        [
          "import",
          "استيراد"
        ],
        [
          "package",
          "تعريف الحزمة"
        ],
        [
          "Scanner",
          "قارئ المدخلات"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "arraylist",
      "ch": 3,
      "title": "القائمة المتغيرة",
      "en": "ArrayList",
      "definition": "ArrayList is a resizable array class in java.util.",
      "body": "يمكن تخزين مجموعة عناصر في قائمة وتعديل عددها. لكل عنصر موقع، ويبدأ ترقيم المواقع من الصفر. لذلك الموقع الأول رقمه صفر، والثاني رقمه واحد.",
      "code": "ArrayList<String> a = new ArrayList<String>();\na.add(\"Apple\");\na.add(\"Orange\");\na.add(\"Banana\");\na.remove(1);\nSystem.out.println(a); // [Apple, Banana]\nSystem.out.println(a.size()); // 2",
      "tip": "الإضافة إضافة، قراءة عنصر قراءة موقع، حذف عنصر حذف موقع، عدد العناصر عدد العناصر، حذف الجميع حذف الجميع، فحص وجود عنصر فحص الوجود.",
      "simple": "قائمة تكبر عند الإضافة وتصغر عند الحذف.",
      "steps": [
        "نضيف التفاح ثم البرتقال ثم الموز.",
        "نحذف العنصر في الموقع واحد؛ أي البرتقال.",
        "نطبع القائمة الباقية ثم عدد عناصرها، وهو اثنان."
      ],
      "definitionEn": "A class representing a resizable list, in the java.util package.",
      "definitionAr": "كلاس يمثل قائمة قابلة لتغيير الحجم، موجود في حزمة الأدوات.",
      "terms": [
        [
          "ArrayList",
          "القائمة المتغيرة"
        ],
        [
          "String",
          "نص"
        ],
        [
          "Integer",
          "عدد صحيح مغلّف"
        ],
        [
          "add",
          "الإضافة"
        ],
        [
          "get",
          "قراءة عنصر"
        ],
        [
          "remove",
          "حذف عنصر"
        ],
        [
          "size",
          "عدد العناصر"
        ],
        [
          "clear",
          "حذف الجميع"
        ],
        [
          "contains",
          "فحص وجود عنصر"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "files",
      "ch": 3,
      "title": "التعامل مع الملفات",
      "en": "File & FileWriter",
      "definition": "File represents a path; FileWriter writes character data to a file.",
      "body": "يمكن إنشاء الكائن يمثل مكان الملف دون إنشاء الملف نفسه. للكتابة نستخدم كاتب ملفات، ثم نكتب النص ونغلق الكاتب عند الانتهاء.",
      "code": "try {\n    FileWriter w = new FileWriter(\"Shaqra.txt\");\n    w.write(\"Shaqra city is beautiful.\");\n    w.close();\n} catch (IOException e) {\n    System.out.println(\"Error\");\n}",
      "tip": "إنشاء كائن تمثيل مسار الملف وحده لا ينشئ الملف الحقيقي. كاتب الملفات للكتابة وقد ينشئ الملف.",
      "simple": "تمثيل مسار الملف مختلف عن الكتابة فيه.",
      "steps": [
        "نحاول فتح كاتب للملف المحدد.",
        "نكتب النص في الملف ثم نغلق الكاتب.",
        "إذا حدث خطأ إدخال أو إخراج، ينتقل التنفيذ إلى معالجة الخطأ."
      ],
      "definitionEn": "A File object represents a path, while FileWriter writes text to a file.",
      "definitionAr": "كائن الملف يمثل مسارًا، بينما كاتب الملفات يكتب نصًا إلى الملف.",
      "terms": [
        [
          "File",
          "تمثيل مسار الملف"
        ],
        [
          "FileWriter",
          "كاتب الملفات"
        ],
        [
          "write",
          "الكتابة"
        ],
        [
          "close",
          "الإغلاق"
        ],
        [
          "IOException",
          "استثناء الإدخال والإخراج"
        ],
        [
          "try-catch",
          "محاولة التنفيذ ومعالجة الخطأ"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "compile",
      "ch": 3,
      "title": "إنشاء الحزمة وتشغيلها",
      "en": "User-defined Packages",
      "definition": "User-defined packages are packages created by programmers.",
      "body": "نكتب اسم الحزمة في أعلى الملف، ونرتب المجلدات بحسبها. عند التشغيل نستخدم اسم الكلاس الكامل، أي اسم الحزمة ثم اسم الكلاس.",
      "code": "javac bookpack/BookDemo.java\njava bookpack.BookDemo\n\njavac -d . MyPackageClass.java",
      "tip": "أمر الترجمة للترجمة. أمر التشغيل للتشغيل. خيار تحديد مجلد الناتج لتحديد وجهة الملفات الناتجة.",
      "simple": "الترجمة أولًا، ثم التشغيل.",
      "steps": [
        "الأمر الأول يترجم ملف المصدر إلى ملف قابل للتشغيل بواسطة بيئة اللغة.",
        "الأمر الثاني يشغّل الكلاس باستخدام اسم الحزمة والكلاس دون امتداد.",
        "الخيار في الأمر الأخير يحدد مجلد الملفات الناتجة؛ النقطة تعني المجلد الحالي."
      ],
      "definitionEn": "Packages created by the programmer to organize project classes and interfaces.",
      "definitionAr": "حزم ينشئها المبرمج لتنظيم الكلاسات والواجهات الخاصة بمشروعه.",
      "terms": [
        [
          "User-defined Packages",
          "الحزم التي ينشئها المبرمج"
        ],
        [
          "package",
          "تعريف الحزمة"
        ],
        [
          "javac",
          "أمر الترجمة"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "inherit",
      "ch": 4,
      "title": "الأب والابن ويرث من",
      "en": "Inheritance",
      "definition": "Inheritance is a process where one class acquires the properties and methods of another class.",
      "body": "تخيّل أن الحيوانات كلها تأكل، لكن الكلب ينبح أيضًا. نضع الأكل في كلاس الحيوان، ثم نجعل كلاس الكلب يرث منه ويضيف النباح. لا نحتاج إعادة كتابة الأكل في كل نوع.",
      "code": "class Animal {\n    void eat() { System.out.println(\"Animal eats\"); }\n}\nclass Dog extends Animal {\n    void bark() { System.out.println(\"Dog barks\"); }\n}",
      "tip": "الفوائد الثلاث: إعادة استخدام الكود، وتنظيم الكلاسات، وإضافة خصائص متخصصة دون تغيير الأساس.",
      "simple": "الابن يأخذ المشترك من الأب، ويضيف ما يميّزه.",
      "steps": [
        "نكتب دالة الأكل في كلاس الحيوان، وهو الأب.",
        "نكتب أن كلاس الكلب يرث من الحيوان.",
        "نضيف دالة النباح في كلاس الكلب، وهو الابن."
      ],
      "definitionEn": "A process in which a class acquires properties and methods of another class.",
      "definitionAr": "عملية يكتسب فيها كلاس خصائص ودوال كلاس آخر.",
      "terms": [
        [
          "Inheritance",
          "الوراثة"
        ],
        [
          "Superclass",
          "الكلاس الأب"
        ],
        [
          "Subclass",
          "الكلاس الابن"
        ],
        [
          "extends",
          "يرث من"
        ],
        [
          "Code reuse",
          "إعادة استخدام الكود"
        ],
        [
          "Organization",
          "التنظيم"
        ],
        [
          "Extensibility",
          "قابلية التوسّع"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "example1",
      "ch": 4,
      "title": "مثال 1: استخدام الموروث",
      "en": "Inherited Methods",
      "definition": "A subclass can use accessible inherited members and add its own members.",
      "body": "الكائن في المثال كلب. عند طلب الأكل يستخدم دالة الحيوان الموروثة. وعند طلب النباح يستخدم الدالة المكتوبة في الكلب نفسه.",
      "code": "Dog d = new Dog();\nd.eat();\nd.bark();\n// Animal eats\n// Dog barks",
      "tip": "الأب لا يأخذ دوال الابن. إنشاء حيوان عادي ثم طلب النباح منه يسبب خطأ.",
      "simple": "إذا لم يغيّر الابن الدالة، يستخدم النسخة الموروثة.",
      "steps": [
        "ننشئ الكائن من كلاس الكلب.",
        "نستدعي الأكل: تُطبع رسالة الأكل الموجودة في الأب.",
        "نستدعي النباح: تُطبع رسالة النباح الموجودة في الابن."
      ],
      "definitionEn": "A subclass can use accessible inherited members and add its own members.",
      "definitionAr": "الكلاس الابن يستطيع استخدام الأعضاء الموروثة المتاحة، وإضافة أعضاء خاصة به.",
      "terms": [
        [
          "Superclass",
          "الكلاس الأب"
        ],
        [
          "Subclass",
          "الكلاس الابن"
        ],
        [
          "Method",
          "الدالة"
        ],
        [
          "Object",
          "الكائن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "multi",
      "ch": 4,
      "title": "سلسلة الوراثة",
      "en": "Multilevel Inheritance",
      "definition": "A class inherits from another class which is itself a subclass.",
      "body": "الجرو يرث من الكلب، والكلب يرث من الحيوان. لذلك يستفيد الجرو من دوال المستويات السابقة المتاحة، ثم يضيف أشياء خاصة به.",
      "code": "class Dog extends Animal {\n    void bark() { System.out.println(\"Bark\"); }\n}\nclass Puppy extends Dog {\n    void play() { System.out.println(\"Play\"); }\n}",
      "tip": "يمكن للكلاس أن يكون ابنًا لكلاس وأبًا لكلاس آخر في الوقت نفسه.",
      "simple": "الوراثة قد تكون سلسلة: جد، ثم أب، ثم ابن.",
      "steps": [
        "الحيوان يعرّف الأكل.",
        "الكلب يرث الأكل ويضيف النباح.",
        "الجرو يرث الاثنين ويضيف اللعب."
      ],
      "definitionEn": "A class inherits from another class that is itself a subclass of a third class.",
      "definitionAr": "وراثة كلاس من كلاس آخر يكون هو نفسه ابنًا لكلاس ثالث.",
      "terms": [
        [
          "Multilevel Inheritance",
          "الوراثة متعددة المستويات"
        ],
        [
          "Superclass",
          "الكلاس الأب"
        ],
        [
          "Subclass",
          "الكلاس الابن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "hier",
      "ch": 4,
      "title": "أب واحد وعدة أبناء",
      "en": "Hierarchical Inheritance",
      "definition": "Multiple subclasses inherit from a single superclass.",
      "body": "الكلب والقط كلاهما حيوان. كلاهما يرث الأكل من الحيوان، لكن كل نوع يضيف صوته الخاص. لا يرث القط دوال الكلب لمجرد أن لهما الأب نفسه.",
      "code": "class Dog extends Animal { }\nclass Cat extends Animal { }",
      "tip": "السلسلة تعني مستويات متتابعة. أما هذا النوع فيعني عدة أبناء للأب نفسه.",
      "simple": "أب واحد له عدة أبناء مختلفين.",
      "steps": [
        "نحدد كلاس الحيوان أبًا.",
        "نجعل الكلب يرث منه.",
        "نجعل القط يرث منه أيضًا، بشكل منفصل عن الكلب."
      ],
      "definitionEn": "Multiple subclasses inherit from one superclass.",
      "definitionAr": "وراثة عدة كلاسات أبناء من كلاس أب واحد.",
      "terms": [
        [
          "Hierarchical Inheritance",
          "الوراثة الهرمية"
        ],
        [
          "Superclass",
          "الكلاس الأب"
        ],
        [
          "Subclass",
          "الكلاس الابن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "instance",
      "ch": 4,
      "title": "مثال 4: فحص النوع",
      "en": "instanceof",
      "definition": "instanceof checks whether an object is an instance of a specified type.",
      "body": "الكائن الكلب يُعتبر كلبًا وحيوانًا أيضًا. أما الكائن الحيوان العادي فلا نعتبره كلبًا تلقائيًا. فحص النوع يعطي صحيحًا أو خطأ.",
      "code": "Animal a = new Animal();\nDog d = new Dog();\nSystem.out.println(d instanceof Dog); // true\nSystem.out.println(d instanceof Animal); // true\nSystem.out.println(a instanceof Dog); // false",
      "tip": "فحص النوع تعيد قيمة منطقية. العلاقة في الوراثة: الكلب نوع من الحيوان، وليس كل حيوان كلبًا.",
      "simple": "اسأل: هل هذا الكائن من هذا النوع؟",
      "steps": [
        "الفحص الأول: هل الكلب كلب؟ نعم.",
        "الفحص الثاني: هل الكلب حيوان؟ نعم، لأنه يرث منه.",
        "الفحص الثالث: هل الحيوان العادي كلب؟ لا."
      ],
      "definitionEn": "An operation that checks whether an object is an instance of a specified type and returns true or false.",
      "definitionAr": "عملية تفحص هل الكائن نسخة من نوع محدد، وتعيد صحيحًا أو خطأ.",
      "terms": [
        [
          "instanceof",
          "فحص النوع"
        ],
        [
          "boolean",
          "قيمة منطقية"
        ],
        [
          "is-a",
          "هو نوع من"
        ],
        [
          "Object",
          "الكائن"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "privateinherit",
      "ch": 4,
      "title": "حدود الوراثة ونهائية",
      "en": "Private & final",
      "definition": "Private members cannot be accessed directly from a subclass; a final class cannot be extended.",
      "body": "إذا كان الحقل الأب خاصًا، لا يستطيع الابن قراءته مباشرة. قد يتيح الأب دالة عامة لقراءته. وهناك كلمة أخرى تمنع الوراثة من الكلاس نهائيًا.",
      "code": "final class Student { }\n// class Level3 extends Student { } // Error",
      "tip": "نهائية على الكلاس تمنع الوراثة؛ على الدالة تمنع إعادة التعريف؛ على المتغير تمنع إعادة التعيين.",
      "simple": "الوراثة لا تفتح الحقول الخاصة للابن.",
      "steps": [
        "في المثال نعلن كلاسًا لا يسمح بالوراثة منه.",
        "محاولة إنشاء كلاس ابن له تسبب خطأ ترجمة.",
        "مع ذلك يمكن إنشاء الكائن من الكلاس الأصلي."
      ],
      "definitionEn": "Private superclass members are not directly accessible to a subclass, and a final class cannot be extended.",
      "definitionAr": "أعضاء الأب الخاصة غير متاحة مباشرة للابن، والكلاس النهائي لا يمكن الوراثة منه.",
      "terms": [
        [
          "private",
          "خاصة"
        ],
        [
          "Getter",
          "دالة القراءة"
        ],
        [
          "final",
          "نهائية"
        ],
        [
          "Overriding",
          "إعادة التعريف"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "override",
      "ch": 4,
      "title": "مثال 6: تغيير تنفيذ الأب",
      "en": "Method Overriding",
      "definition": "A subclass provides its own implementation of an inherited method with the same signature.",
      "body": "دالة الأكل موجودة في الأب. إذا كتب الابن دالة بالاسم نفسه والمعاملات نفسها، فإنه يقدم نسخته الخاصة. عند استدعائها على الكائن الكلب، تعمل نسخة الكلب.",
      "code": "class Dog extends Animal {\n    @Override\n    void eat() { System.out.println(\"Dog eats\"); }\n}\n// Inside main:\nDog d = new Dog();\nd.eat(); // Dog eats",
      "tip": "لا تخلطها مع التحميل الزائد: هناك نغيّر المعاملات، وهنا نبقيها نفسها ونغيّر التنفيذ في الابن.",
      "simple": "الابن يستبدل سلوك الدالة الموروثة بسلوكه الخاص.",
      "steps": [
        "نكتب في الابن دالة أكل لها اسم دالة الأب والمعاملاتها نفسها.",
        "نجعلها تطبع رسالة خاصة بالكلب.",
        "عند الاستدعاء تظهر رسالة الكلب فقط؛ لا تعمل نسخة الأب تلقائيًا."
      ],
      "definitionEn": "A subclass provides its own implementation of an inherited method with the same name and parameters.",
      "definitionAr": "تقديم الكلاس الابن تنفيذًا خاصًا لدالة موروثة تحمل الاسم والمعاملات نفسها.",
      "terms": [
        [
          "Overriding",
          "إعادة التعريف"
        ],
        [
          "Overloading",
          "التحميل الزائد"
        ],
        [
          "Method",
          "الدالة"
        ],
        [
          "Parameters",
          "المعاملات"
        ]
      ],
      "arabicReady": true
    },
    {
      "id": "super",
      "ch": 4,
      "title": "استدعاء نسخة الأب",
      "en": "super",
      "definition": "super is used to access an accessible superclass member.",
      "body": "بعد أن يغيّر الابن تنفيذ الدالة، يستطيع استدعاء نسخة الأب من داخل دالته. الناتج يتبع ترتيب الأسطر التي كتبتها.",
      "code": "class Dog extends Animal {\n    void eat() {\n        super.eat();\n        System.out.println(\"Dog eats\");\n    }\n}\n// d.eat() prints:\n// Animal eats\n// Dog eats",
      "tip": "مرجع الأب لأعضاء الأب المتاحة. لا تمنح الوصول المباشر إلى الحقول الخاصة به الخاصة.",
      "simple": "إذا أردت نسخة الأب أيضًا، اطلبها صراحةً.",
      "steps": [
        "داخل دالة الابن نستدعي نسخة الأب أولًا، فتظهر رسالة الحيوان.",
        "بعد ذلك نطبع رسالة الكلب.",
        "لو عكست ترتيب السطرين، ينعكس ترتيب الناتج."
      ],
      "definitionEn": "The super keyword accesses an accessible superclass member, such as calling its version of a method.",
      "definitionAr": "كلمة تستخدم للوصول إلى عضو متاح في الكلاس الأب، مثل استدعاء نسخته من دالة.",
      "terms": [
        [
          "super",
          "مرجع الأب"
        ],
        [
          "this",
          "الكائن الحالي"
        ],
        [
          "Method",
          "الدالة"
        ],
        [
          "private",
          "خاصة"
        ]
      ],
      "arabicReady": true
    }
  ],
  "questions": [
    {
      "id": "m1",
      "ch": 1,
      "type": "mcq",
      "prompt": "أي مصطلح يعني Blueprint for objects؟",
      "options": [
        "Class",
        "Object",
        "Method",
        "Package"
      ],
      "correct": 0,
      "explain": "Class هو القالب؛ Object نسخة منه.",
      "promptEn": "Which term means a blueprint for objects?",
      "optionsEn": [
        "Class",
        "Object",
        "Method",
        "Package"
      ],
      "explainEn": "A class is the blueprint; an object is an instance of it."
    },
    {
      "id": "m2",
      "ch": 1,
      "type": "mcq",
      "prompt": "أي كلمة تنشئ Object؟",
      "options": [
        "class",
        "new",
        "static",
        "return"
      ],
      "correct": 1,
      "explain": "new لإنشاء Object.",
      "promptEn": "Which keyword creates an object?",
      "optionsEn": [
        "class",
        "new",
        "static",
        "return"
      ],
      "explainEn": "new creates an object."
    },
    {
      "id": "m3",
      "ch": 1,
      "type": "mcq",
      "prompt": "اسم آخر لـ Attributes؟",
      "options": [
        "Arguments",
        "Fields",
        "Packages",
        "Constructors"
      ],
      "correct": 1,
      "explain": "Attributes وFields اسمان للFields.",
      "promptEn": "What is another name for attributes?",
      "optionsEn": [
        "Arguments",
        "Fields",
        "Packages",
        "Constructors"
      ],
      "explainEn": "Attributes are also called fields."
    },
    {
      "id": "m4",
      "ch": 1,
      "type": "mcq",
      "prompt": "أي معدّل يسمح بالوصول داخل الكلاس نفسه فقط؟",
      "options": [
        "public",
        "protected",
        "private",
        "default"
      ],
      "correct": 2,
      "explain": "private يمنع الوصول المباشر من كلاسات أخرى.",
      "promptEn": "Which access modifier allows access only inside the same class?",
      "optionsEn": [
        "public",
        "protected",
        "private",
        "default"
      ],
      "explainEn": "private prevents direct access from other classes."
    },
    {
      "id": "m5",
      "ch": 1,
      "type": "mcq",
      "prompt": "ما معنى void؟",
      "options": [
        "قيمة صفر",
        "لا ترجع الميثود قيمة",
        "الميثود خاصة",
        "الميثود تحتاج Object"
      ],
      "correct": 1,
      "explain": "void نوع إرجاع يدل على عدم إعادة قيمة.",
      "promptEn": "What does void mean?",
      "optionsEn": [
        "A value of zero",
        "The method returns no value",
        "The method is private",
        "The method requires an object"
      ],
      "explainEn": "void indicates that a method returns no value."
    },
    {
      "id": "m6",
      "ch": 1,
      "type": "mcq",
      "prompt": "ما الذي يشير إلى Object الحالي؟",
      "options": [
        "super",
        "new",
        "this",
        "class"
      ],
      "correct": 2,
      "explain": "this تشير للObject الحالي.",
      "promptEn": "Which keyword refers to the current object?",
      "optionsEn": [
        "super",
        "new",
        "this",
        "class"
      ],
      "explainEn": "this refers to the current object."
    },
    {
      "id": "m7",
      "ch": 1,
      "type": "mcq",
      "prompt": "عدم كتابة Access modifier يعني:",
      "options": [
        "private",
        "public",
        "default",
        "static"
      ],
      "correct": 2,
      "explain": "default يتيح الوصول داخل Packagesة نفسها.",
      "promptEn": "What access applies when no access modifier is written?",
      "optionsEn": [
        "private",
        "public",
        "default",
        "static"
      ],
      "explainEn": "Default access allows access within the same package."
    },
    {
      "id": "m8",
      "ch": 1,
      "type": "mcq",
      "prompt": "أي جزء في إنشاء Object يمثل Instantiation؟",
      "options": [
        "new",
        "اسم Variable",
        "public",
        "println"
      ],
      "correct": 0,
      "explain": "new تنشئ Object؛ استدعاء Constructor يهيئه.",
      "promptEn": "Which part of object creation performs instantiation?",
      "optionsEn": [
        "new",
        "The variable name",
        "public",
        "println"
      ],
      "explainEn": "new creates the object; the constructor initializes it."
    },
    {
      "id": "t1",
      "ch": 1,
      "type": "tf",
      "prompt": "كل ميثود public تحتاج Object حتى لو كانت static.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "الحاجة إلى Object تتعلق بكونها instance method، لا بكونها public.",
      "promptEn": "Every public method requires an object, even if it is static.",
      "explainEn": "An object is required for an instance method, not merely because a method is public.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t2",
      "ch": 1,
      "type": "tf",
      "prompt": "يمكن استدعاء ميثود static دون إنشاء Object.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "تُستدعى عن طريق الكلاس.",
      "promptEn": "A static method can be called without creating an object.",
      "explainEn": "It can be called through the class.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t3",
      "ch": 1,
      "type": "tf",
      "prompt": "تعديل Field غير static في Object مستقل يغيّر جميع Objects.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "لكل Object مستقل قيم Fields الخاصة به الخاصة.",
      "promptEn": "Changing a non-static field in one independent object changes all objects.",
      "explainEn": "Each independent object has its own instance field values.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t4",
      "ch": 1,
      "type": "tf",
      "prompt": "final تمنع إعادة تعيين Variable بعد تهيئته.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "تمنع إعادة التعيين.",
      "promptEn": "final prevents reassignment of a variable after initialization.",
      "explainEn": "It prevents reassignment.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "m9",
      "ch": 2,
      "type": "mcq",
      "prompt": "في الاستدعاء show(\"Ahmed\",20)، ماذا تُسمّى القيم المرسلة؟",
      "options": [
        "Fields",
        "Arguments",
        "Parameters",
        "Packages"
      ],
      "correct": 1,
      "explain": "Arguments في الاستدعاء؛ Parameters في التعريف.",
      "promptEn": "In show(\"Ahmed\", 20), what are the values passed in the call called?",
      "optionsEn": [
        "Fields",
        "Arguments",
        "Parameters",
        "Packages"
      ],
      "explainEn": "Arguments appear in a call; parameters appear in a definition."
    },
    {
      "id": "m10",
      "ch": 2,
      "type": "mcq",
      "prompt": "ما الذي يكفي لتحقيق Overloading؟",
      "options": [
        "تغيير Return type فقط",
        "تغيير أسماء Parameters فقط",
        "اختلاف قائمة أنواع Parameters أو عددها",
        "إضافة public فقط"
      ],
      "correct": 2,
      "explain": "لابد من اختلاف قائمة Parameters؛ Return type وحده لا يكفي.",
      "promptEn": "Which change is sufficient for method overloading?",
      "optionsEn": [
        "Changing only the return type",
        "Changing only parameter names",
        "Changing parameter types or their number",
        "Adding only public"
      ],
      "explainEn": "The parameter list must differ; changing only the return type is insufficient."
    },
    {
      "id": "m11",
      "ch": 2,
      "type": "mcq",
      "prompt": "أي ميثود تقرأ قيمة private field؟",
      "options": [
        "Setter",
        "Getter",
        "Constructor فقط",
        "main فقط"
      ],
      "correct": 1,
      "explain": "Getter يعيد القيمة.",
      "promptEn": "Which method reads the value of a private field?",
      "optionsEn": [
        "Setter",
        "Getter",
        "Constructor only",
        "main only"
      ],
      "explainEn": "A getter returns the field value."
    },
    {
      "id": "m12",
      "ch": 2,
      "type": "mcq",
      "prompt": "Getter دون Setter يتيح عادة:",
      "options": [
        "Write-only",
        "Read-only",
        "وراثة متعددة",
        "تغيير Field إلى public"
      ],
      "correct": 1,
      "explain": "يمكن قراءة القيمة دون تعديلها عبر هذه الواجهة.",
      "promptEn": "What does a getter without a setter usually provide?",
      "optionsEn": [
        "Write-only access",
        "Read-only access",
        "Multiple inheritance",
        "Changing the field to public"
      ],
      "explainEn": "The value can be read but cannot be changed through this interface."
    },
    {
      "id": "m13",
      "ch": 2,
      "type": "mcq",
      "prompt": "أي اختيار يحقق Encapsulation؟",
      "options": [
        "public fields فقط",
        "private fields وpublic getters/setters",
        "static fields فقط",
        "حذف كل الميثودز"
      ],
      "correct": 1,
      "explain": "Encapsulation يخفي البيانات ويوفر وصولًا متحكمًا به.",
      "promptEn": "Which choice implements encapsulation?",
      "optionsEn": [
        "Public fields only",
        "Private fields with public getters/setters",
        "Static fields only",
        "Removing all methods"
      ],
      "explainEn": "Encapsulation hides data and provides controlled access to it."
    },
    {
      "id": "m14",
      "ch": 2,
      "type": "mcq",
      "prompt": "Variable مُعرّف في for(int i=0;...) متاح:",
      "options": [
        "داخل الحلقة",
        "في جميع الكلاسات",
        "بعد الحلقة دائمًا",
        "قبل تعريفه"
      ],
      "correct": 0,
      "explain": "نطاقه الحلقة التي عُرّف بها.",
      "promptEn": "Where is a variable declared in for(int i=0;...) accessible?",
      "optionsEn": [
        "Inside the loop",
        "In every class",
        "Always after the loop",
        "Before its declaration"
      ],
      "explainEn": "Its scope is the loop in which it is declared."
    },
    {
      "id": "t5",
      "ch": 2,
      "type": "tf",
      "prompt": "return تطبع القيمة على الشاشة.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "تعيد القيمة للمستدعي، ولا تطبعها.",
      "promptEn": "return prints a value on the screen.",
      "explainEn": "It returns the value to the caller; it does not print it.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t6",
      "ch": 2,
      "type": "tf",
      "prompt": "يمكن استخدام Variable محلي قبل سطر تعريفه.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "يصبح متاحًا بعد تعريفه داخل نطاقه.",
      "promptEn": "A local variable can be used before its declaration.",
      "explainEn": "It becomes accessible after its declaration within its scope.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t7",
      "ch": 2,
      "type": "tf",
      "prompt": "Setter عادة تستقبل القيمة الجديدة.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "تعيّن القيمة أو تعدلها.",
      "promptEn": "A setter usually receives the new value.",
      "explainEn": "It assigns or changes the value.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t8",
      "ch": 2,
      "type": "tf",
      "prompt": "تغيير Return type فقط يكفي لعمل Overloading.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "الاسم وParameters المتطابقة تجعل التعريف متعارضًا.",
      "promptEn": "Changing only the return type is enough for overloading.",
      "explainEn": "Identical method names and parameter lists cause a conflicting declaration.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "m15",
      "ch": 3,
      "type": "mcq",
      "prompt": "أي Package تُستورد تلقائيًا؟",
      "options": [
        "java.io",
        "java.util",
        "java.lang",
        "bookpack"
      ],
      "correct": 2,
      "explain": "java.lang تضم الأساسيات مثل String وMath.",
      "promptEn": "Which package is imported automatically?",
      "optionsEn": [
        "java.io",
        "java.util",
        "java.lang",
        "bookpack"
      ],
      "explainEn": "java.lang includes basic classes such as String and Math."
    },
    {
      "id": "m16",
      "ch": 3,
      "type": "mcq",
      "prompt": "Scanner وArrayList موجودتان في:",
      "options": [
        "java.lang",
        "java.util",
        "java.io",
        "java.file"
      ],
      "correct": 1,
      "explain": "كلتاهما في java.util.",
      "promptEn": "Which package contains Scanner and ArrayList?",
      "optionsEn": [
        "java.lang",
        "java.util",
        "java.io",
        "java.file"
      ],
      "explainEn": "Both are in java.util."
    },
    {
      "id": "m17",
      "ch": 3,
      "type": "mcq",
      "prompt": "أي استيراد صحيح لكل الكلاسات المتاحة من java.util؟",
      "options": [
        "import java.util.*;",
        "package java.util.*;",
        "include java.util;",
        "import java.util.all;"
      ],
      "correct": 0,
      "explain": "نستخدم import ثم اسم Packagesة ثم .*;",
      "promptEn": "Which statement correctly imports all accessible classes from java.util?",
      "optionsEn": [
        "import java.util.*;",
        "package java.util.*;",
        "include java.util;",
        "import java.util.all;"
      ],
      "explainEn": "Use import followed by the package name and .*;"
    },
    {
      "id": "m18",
      "ch": 3,
      "type": "mcq",
      "prompt": "ما وظيفة -d في javac؟",
      "options": [
        "حذف الملفات",
        "تحديد وجهة ملفات class",
        "تشغيل البرنامج",
        "تعريف ميثود"
      ],
      "correct": 1,
      "explain": "-d يحدد مجلد الناتج، والنقطة تعني المجلد الحالي.",
      "promptEn": "What does -d do in javac?",
      "optionsEn": [
        "Deletes files",
        "Specifies the destination of class files",
        "Runs the program",
        "Defines a method"
      ],
      "explainEn": "-d specifies the output directory; a dot means the current directory."
    },
    {
      "id": "m19",
      "ch": 3,
      "type": "mcq",
      "prompt": "تشغيل BookDemo من bookpack يكون:",
      "options": [
        "java BookDemo.java",
        "java bookpack.BookDemo",
        "javac bookpack.BookDemo",
        "java bookpack/BookDemo.class"
      ],
      "correct": 1,
      "explain": "نستخدم java مع الاسم المؤهل بPackagesة دون امتداد.",
      "promptEn": "Which command runs BookDemo in the bookpack package?",
      "optionsEn": [
        "java BookDemo.java",
        "java bookpack.BookDemo",
        "javac bookpack.BookDemo",
        "java bookpack/BookDemo.class"
      ],
      "explainEn": "Use java with the fully qualified class name, without a file extension."
    },
    {
      "id": "m20",
      "ch": 3,
      "type": "mcq",
      "prompt": "أي ميثود تعيد عدد عناصر ArrayList؟",
      "options": [
        "length()",
        "size()",
        "count()",
        "get()"
      ],
      "correct": 1,
      "explain": "size() عدد العناصر.",
      "promptEn": "Which method returns the number of elements in an ArrayList?",
      "optionsEn": [
        "length()",
        "size()",
        "count()",
        "get()"
      ],
      "explainEn": "size() returns the number of elements."
    },
    {
      "id": "m21",
      "ch": 3,
      "type": "mcq",
      "prompt": "أي كلاس يكتب نصًا إلى ملف؟",
      "options": [
        "File فقط",
        "Math",
        "FileWriter",
        "ArrayList"
      ],
      "correct": 2,
      "explain": "FileWriter مع write ثم close.",
      "promptEn": "Which class writes text to a file?",
      "optionsEn": [
        "File only",
        "Math",
        "FileWriter",
        "ArrayList"
      ],
      "explainEn": "Use FileWriter with write, then close."
    },
    {
      "id": "m22",
      "ch": 3,
      "type": "mcq",
      "prompt": "Package هي:",
      "options": [
        "Object من String",
        "مساحة أسماء لكلاسات وواجهات مرتبطة",
        "ميثود خاصة",
        "قيمة boolean"
      ],
      "correct": 1,
      "explain": "تجمع العناصر المرتبطة وتجنب تعارض الأسماء.",
      "promptEn": "What is a package?",
      "optionsEn": [
        "A String object",
        "A namespace for related classes and interfaces",
        "A private method",
        "A boolean value"
      ],
      "explainEn": "It groups related elements and avoids name conflicts."
    },
    {
      "id": "t9",
      "ch": 3,
      "type": "tf",
      "prompt": "new File(\"a.txt\") ينشئ الملف الحقيقي تلقائيًا.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "ينشئ Object يمثل المسار فقط.",
      "promptEn": "new File(\"a.txt\") automatically creates the actual file.",
      "explainEn": "It creates an object representing the path only.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t10",
      "ch": 3,
      "type": "tf",
      "prompt": "ArrayList قائمة قابلة لتغيير الحجم.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "تزيد وتنقص عند إضافة العناصر وحذفها.",
      "promptEn": "ArrayList is a resizable list.",
      "explainEn": "It grows and shrinks as elements are added and removed.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t11",
      "ch": 3,
      "type": "tf",
      "prompt": "Math تحتاج دائمًا import صريحًا.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "Math في java.lang المستوردة تلقائيًا.",
      "promptEn": "Math always requires an explicit import.",
      "explainEn": "Math belongs to java.lang, which is imported automatically.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t12",
      "ch": 3,
      "type": "tf",
      "prompt": "contains تعيد true أو false.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "تفحص وجود عنصر في القائمة.",
      "promptEn": "contains returns true or false.",
      "explainEn": "It checks whether the list contains an element.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "m23",
      "ch": 4,
      "type": "mcq",
      "prompt": "في class Dog extends Animal، من هو Superclass؟",
      "options": [
        "Dog",
        "Animal",
        "extends",
        "كلاهما ابن"
      ],
      "correct": 1,
      "explain": "Animal الأب الذي يرث منه Dog.",
      "promptEn": "In class Dog extends Animal, which is the superclass?",
      "optionsEn": [
        "Dog",
        "Animal",
        "extends",
        "Both are subclasses"
      ],
      "explainEn": "Animal is the superclass from which Dog inherits."
    },
    {
      "id": "m24",
      "ch": 4,
      "type": "mcq",
      "prompt": "أي كلمة تنشئ Inheritance بين كلاسين؟",
      "options": [
        "implements",
        "inherits",
        "extends",
        "instanceof"
      ],
      "correct": 2,
      "explain": "extends تستخدم مع وراثة الكلاسات.",
      "promptEn": "Which keyword establishes inheritance between two classes?",
      "optionsEn": [
        "implements",
        "inherits",
        "extends",
        "instanceof"
      ],
      "explainEn": "extends is used for class inheritance."
    },
    {
      "id": "m25",
      "ch": 4,
      "type": "mcq",
      "prompt": "أي علاقة تعبّر عن Inheritance؟",
      "options": [
        "has-a دائمًا",
        "is-a",
        "equals فقط",
        "لا توجد علاقة"
      ],
      "correct": 1,
      "explain": "Dog is an Animal.",
      "promptEn": "Which relationship represents inheritance?",
      "optionsEn": [
        "Always has-a",
        "is-a",
        "Only equals",
        "No relationship"
      ],
      "explainEn": "A Dog is an Animal."
    },
    {
      "id": "m26",
      "ch": 4,
      "type": "mcq",
      "prompt": "Animal ثم Dog ثم Puppy مثال على:",
      "options": [
        "Hierarchical",
        "Multilevel",
        "Overloading",
        "Encapsulation"
      ],
      "correct": 1,
      "explain": "سلسلة مستويات وراثة.",
      "promptEn": "Animal, then Dog, then Puppy is an example of:",
      "optionsEn": [
        "Hierarchical",
        "Multilevel",
        "Overloading",
        "Encapsulation"
      ],
      "explainEn": "This is a chain of inheritance levels."
    },
    {
      "id": "m27",
      "ch": 4,
      "type": "mcq",
      "prompt": "Dog وCat يرثان من Animal. هذا:",
      "options": [
        "Multilevel",
        "Hierarchical",
        "Overloading",
        "Package"
      ],
      "correct": 1,
      "explain": "عدة أبناء لأب واحد.",
      "promptEn": "Dog and Cat both inherit from Animal. This is:",
      "optionsEn": [
        "Multilevel",
        "Hierarchical",
        "Overloading",
        "Package"
      ],
      "explainEn": "Several subclasses share one superclass."
    },
    {
      "id": "m28",
      "ch": 4,
      "type": "mcq",
      "prompt": "ما نوع ناتج instanceof؟",
      "options": [
        "int",
        "String",
        "boolean",
        "void"
      ],
      "correct": 2,
      "explain": "true أو false.",
      "promptEn": "What is the result type of instanceof?",
      "optionsEn": [
        "int",
        "String",
        "boolean",
        "void"
      ],
      "explainEn": "It returns true or false."
    },
    {
      "id": "m29",
      "ch": 4,
      "type": "mcq",
      "prompt": "أي عضو لا يمكن للابن الوصول إليه مباشرة؟",
      "options": [
        "public",
        "protected",
        "private",
        "ميثود موروثة متاحة"
      ],
      "correct": 2,
      "explain": "private داخل الكلاس الذي يعرّفه فقط.",
      "promptEn": "Which member cannot be accessed directly by a subclass?",
      "optionsEn": [
        "public",
        "protected",
        "private",
        "An accessible inherited method"
      ],
      "explainEn": "private members are directly accessible only inside their declaring class."
    },
    {
      "id": "m30",
      "ch": 4,
      "type": "mcq",
      "prompt": "ما نتيجة إعلان كلاس final؟",
      "options": [
        "لا يحتوي ميثودز",
        "لا يمكن إنشاء Object منه",
        "لا يمكن Inheritance منه",
        "كل Fields الخاصة به private"
      ],
      "correct": 2,
      "explain": "final على الكلاس تمنع extends منه.",
      "promptEn": "What is the effect of declaring a class final?",
      "optionsEn": [
        "It has no methods",
        "No objects can be created from it",
        "It cannot be inherited from",
        "All its fields are private"
      ],
      "explainEn": "A final class cannot be extended."
    },
    {
      "id": "m31",
      "ch": 4,
      "type": "mcq",
      "prompt": "كيف تستدعي نسخة الأب من eat داخل الابن؟",
      "options": [
        "this.eat();",
        "super.eat();",
        "parent.eat();",
        "new.eat();"
      ],
      "correct": 1,
      "explain": "super.eat تستدعي إصدار الأب المتاح.",
      "promptEn": "How do you call the superclass version of eat inside a subclass?",
      "optionsEn": [
        "this.eat();",
        "super.eat();",
        "parent.eat();",
        "new.eat();"
      ],
      "explainEn": "super.eat() calls the accessible superclass implementation."
    },
    {
      "id": "m32",
      "ch": 4,
      "type": "mcq",
      "prompt": "Overriding يتطلب:",
      "options": [
        "نفس الاسم وParameters مختلفة فقط",
        "نفس التوقيع في الأب والابن",
        "تغيير اسم الميثود",
        "تغيير Return type وحده"
      ],
      "correct": 1,
      "explain": "الابن يقدم تنفيذًا لميثود موروثة بنفس الاسم وParameters.",
      "promptEn": "What does overriding require?",
      "optionsEn": [
        "The same name with different parameters only",
        "The same signature in the superclass and subclass",
        "Changing the method name",
        "Changing only the return type"
      ],
      "explainEn": "The subclass provides an implementation with the same method name and parameters."
    },
    {
      "id": "m33",
      "ch": 4,
      "type": "mcq",
      "prompt": "أي عبارة تلخص Code reuse؟",
      "options": [
        "كتابة المشترك مرة في الأب",
        "نسخ الميثود في كل كلاس",
        "حذف الأب",
        "جعل كل شيء private"
      ],
      "correct": 0,
      "explain": "المشترك في الأب يُعاد استخدامه في الأبناء.",
      "promptEn": "Which statement describes code reuse?",
      "optionsEn": [
        "Writing shared code once in the superclass",
        "Copying the method into every class",
        "Removing the superclass",
        "Making everything private"
      ],
      "explainEn": "Shared superclass code is reused by subclasses."
    },
    {
      "id": "m34",
      "ch": 4,
      "type": "mcq",
      "prompt": "Extensibility في Inheritance تعني:",
      "options": [
        "إضافة خصائص متخصصة دون تغيير الأساس",
        "منع كل التعديلات",
        "حذف الميثودز",
        "استيراد java.lang"
      ],
      "correct": 0,
      "explain": "يمكن إضافة تخصصات في الأبناء مع الحفاظ على الأساس.",
      "promptEn": "What does extensibility mean in inheritance?",
      "optionsEn": [
        "Adding specialized features without changing the base",
        "Preventing every change",
        "Removing methods",
        "Importing java.lang"
      ],
      "explainEn": "Subclasses can add specialized features while keeping the base."
    },
    {
      "id": "m35",
      "ch": 4,
      "type": "mcq",
      "prompt": "إن لم يعرّف Dog ميثود eat المتاحة في Animal، فإن d.eat():",
      "options": [
        "خطأ دائمًا",
        "ينفذ ميثود Animal",
        "لا يفعل شيئًا",
        "ينشئ كلاسًا"
      ],
      "correct": 1,
      "explain": "يرث Dog الميثود المتاحة من Animal.",
      "promptEn": "If Dog does not define the accessible eat method from Animal, what does d.eat() do?",
      "optionsEn": [
        "Always causes an error",
        "Runs the Animal method",
        "Does nothing",
        "Creates a class"
      ],
      "explainEn": "Dog inherits the accessible method from Animal."
    },
    {
      "id": "m36",
      "ch": 4,
      "type": "mcq",
      "prompt": "إذا عرّف Dog نسخة eat الخاصة به فإن d.eat():",
      "options": [
        "ينفذ الأب ثم الابن تلقائيًا",
        "ينفذ نسخة Dog",
        "ينفذ الأب فقط",
        "يطبع null"
      ],
      "correct": 1,
      "explain": "لا تعمل نسخة الأب تلقائيًا؛ يمكن طلبها باستخدام super.",
      "promptEn": "If Dog defines its own version of eat, what does d.eat() do?",
      "optionsEn": [
        "Automatically runs superclass then subclass",
        "Runs the Dog version",
        "Runs only the superclass version",
        "Prints null"
      ],
      "explainEn": "The superclass version does not run automatically; it can be called with super."
    },
    {
      "id": "t13",
      "ch": 4,
      "type": "tf",
      "prompt": "Superclass يسمى Child class.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "Superclass الأب؛ Subclass الابن.",
      "promptEn": "A superclass is called a child class.",
      "explainEn": "The superclass is the parent; the subclass is the child.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t14",
      "ch": 4,
      "type": "tf",
      "prompt": "يمكن للابن إضافة Fields وميثودز خاصة به.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "يجمع الموروث المتاح وما يضيفه بنفسه.",
      "promptEn": "A subclass can add its own fields and methods.",
      "explainEn": "It combines accessible inherited members with its own members.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t15",
      "ch": 4,
      "type": "tf",
      "prompt": "يمكن أن يكون Subclass أبًا لكلاس آخر.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "هذا يظهر في Multilevel inheritance.",
      "promptEn": "A subclass can be a superclass of another class.",
      "explainEn": "This occurs in multilevel inheritance.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t16",
      "ch": 4,
      "type": "tf",
      "prompt": "Dog extends Animal تعني أن كل Animal هو Dog.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "تعني Dog is an Animal.",
      "promptEn": "Dog extends Animal means every Animal is a Dog.",
      "explainEn": "It means a Dog is an Animal.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t17",
      "ch": 4,
      "type": "tf",
      "prompt": "super تسمح بالوصول المباشر إلى private في الأب.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "super تحترم Access Modifiers.",
      "promptEn": "super allows direct access to private members of the superclass.",
      "explainEn": "super respects access modifiers.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t18",
      "ch": 4,
      "type": "tf",
      "prompt": "Object Puppy يعتبر Animal إذا كان Puppy يرث Dog وDog يرث Animal.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 0,
      "explain": "Object من نوع كلاسه وأسلافه.",
      "promptEn": "A Puppy object is an Animal if Puppy extends Dog and Dog extends Animal.",
      "explainEn": "An object is an instance of its own class and its ancestors.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t19",
      "ch": 4,
      "type": "tf",
      "prompt": "Cat يرث bark من Dog لأن الاثنين يرثان Animal.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "الأخوة في شجرة Inheritance لا يرثون أعضاء بعضهم.",
      "promptEn": "Cat inherits bark from Dog because both inherit from Animal.",
      "explainEn": "Sibling classes do not inherit each other's members.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "t20",
      "ch": 4,
      "type": "tf",
      "prompt": "Overloading تحتاج وراثة دائمًا.",
      "options": [
        "صح",
        "خطأ"
      ],
      "correct": 1,
      "explain": "يمكن حدوثها داخل كلاس واحد.",
      "promptEn": "Overloading always requires inheritance.",
      "explainEn": "It can occur within a single class.",
      "optionsEn": [
        "True",
        "False"
      ]
    },
    {
      "id": "o1",
      "ch": 1,
      "type": "output",
      "prompt": "اكتب الناتج سطرًا بسطر.",
      "code": "class Test { int x = 10; }\n// Inside main:\nTest a = new Test();\nTest b = new Test();\nb.x = 20;\nSystem.out.println(a.x);\nSystem.out.println(b.x);",
      "answer": "10\n20",
      "explain": "a وb Objects مستقلان؛ تغير b فقط.",
      "promptEn": "Write the output line by line.",
      "explainEn": "a and b are independent objects; only b changes."
    },
    {
      "id": "o2",
      "ch": 1,
      "type": "output",
      "prompt": "ناتج أم خطأ؟ اكتب ERROR عند خطأ الترجمة.",
      "code": "class Person { private int age = 30; }\n// Inside main in another class:\nPerson p = new Person();\nSystem.out.println(p.age);",
      "answer": "ERROR",
      "explain": "لا يمكن الوصول إلى private من كلاس آخر. لا يحدث تشغيل.",
      "promptEn": "Output or error? Write ERROR for a compilation error.",
      "explainEn": "private cannot be accessed from another class. The program does not run."
    },
    {
      "id": "o3",
      "ch": 1,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "class Test {\n int x;\n Test(int x) { this.x=x; }\n}\n// Inside main:\nTest t = new Test(7);\nSystem.out.println(t.x);",
      "answer": "7",
      "explain": "this.x هو Field الذي أخذ قيمة Parameter 7.",
      "promptEn": "Write the output.",
      "explainEn": "this.x is the field assigned the parameter value 7."
    },
    {
      "id": "o4",
      "ch": 2,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "static int calc(int x) {\n System.out.println(\"Hello\");\n return x+1;\n}\n// Inside main:\nSystem.out.println(calc(4));",
      "answer": "Hello\n5",
      "explain": "تطبع الميثود Hello ثم ترجع 5 للطباعة الخارجية.",
      "promptEn": "Write the output.",
      "explainEn": "The method prints Hello, then returns 5 for the outer print statement."
    },
    {
      "id": "o5",
      "ch": 2,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "static int calc(int x) {\n System.out.println(\"Hello\");\n return x+1;\n}\n// Inside main:\ncalc(4);",
      "answer": "Hello",
      "explain": "Return value 5 لم تُطبع.",
      "promptEn": "Write the output.",
      "explainEn": "The returned value 5 is not printed."
    },
    {
      "id": "o6",
      "ch": 2,
      "type": "output",
      "prompt": "اكتب الناتج، أو NO OUTPUT إذا لم يُطبع شيء.",
      "code": "static int twice(int n) { return n*2; }\n// Inside main:\ntwice(4);",
      "answer": "NO OUTPUT",
      "explain": "الإرجاع وحده لا يطبع شيئًا.",
      "promptEn": "Write the output, or NO OUTPUT if nothing is printed.",
      "explainEn": "Returning a value alone does not print anything."
    },
    {
      "id": "o7",
      "ch": 2,
      "type": "output",
      "prompt": "اكتب الناتج أو ERROR.",
      "code": "static void greet() { System.out.println(\"Hi\"); }\n// Inside main:\nSystem.out.println(greet());",
      "answer": "ERROR",
      "explain": "void لا تُرجع قيمة يمكن تمريرها إلى println.",
      "promptEn": "Write the output or ERROR.",
      "explainEn": "void returns no value that can be passed to println."
    },
    {
      "id": "o8",
      "ch": 2,
      "type": "output",
      "prompt": "تتبّع الاستدعاءات بالترتيب.",
      "code": "static int calc(int x) {\n System.out.println(x);\n return x*2;\n}\n// Inside main:\nint a = calc(3);\nSystem.out.println(a+1);\nSystem.out.println(calc(2));",
      "answer": "3\n7\n2\n4",
      "explain": "الأول يطبع 3 ويعيد 6؛ نطبع 7. الثاني يطبع 2 ثم نطبع قيمته المعادة 4.",
      "promptEn": "Trace the calls in order.",
      "explainEn": "The first call prints 3 and returns 6; then 7 is printed. The second prints 2, then its returned value 4 is printed."
    },
    {
      "id": "o9",
      "ch": 2,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "static int twice(int n) { return n*2; }\n// Inside main:\nfor(int i=1;i<=3;i++) {\n System.out.println(twice(i));\n}",
      "answer": "2\n4\n6",
      "explain": "Parameters 1 ثم 2 ثم 3، وكل قيمة تتضاعف.",
      "promptEn": "Write the output.",
      "explainEn": "The arguments are 1, then 2, then 3; each value is doubled."
    },
    {
      "id": "o10",
      "ch": 2,
      "type": "output",
      "prompt": "اكتب الناتج أو ERROR.",
      "code": "// Inside main:\nif (true) { int x=5; }\nSystem.out.println(x);",
      "answer": "ERROR",
      "explain": "x خارج نطاق الكتلة التي عُرّف فيها.",
      "promptEn": "Write the output or ERROR.",
      "explainEn": "x is outside the scope of the block where it was declared."
    },
    {
      "id": "o11",
      "ch": 2,
      "type": "output",
      "prompt": "انتبه لترتيب الجمع.",
      "code": "System.out.println(\"Result: \" + 2 + 3);\nSystem.out.println(\"Result: \" + (2 + 3));",
      "answer": "Result: 23\nResult: 5",
      "explain": "الأول ضم نصوص بالتتابع. الأقواس في الثاني تنفذ الجمع الحسابي أولًا.",
      "promptEn": "Pay attention to the order of addition.",
      "explainEn": "The first line concatenates strings from left to right. Parentheses make the second line perform arithmetic first."
    },
    {
      "id": "o12",
      "ch": 2,
      "type": "output",
      "prompt": "أي نسخة من الميثود تعمل؟",
      "code": "static int add(int a,int b){ return a+b; }\nstatic double add(double a,double b){ return a+b; }\n// Inside main:\nSystem.out.println(add(2,3));\nSystem.out.println(add(2.5,3.0));",
      "answer": "5\n5.5",
      "explain": "الأول int والثاني double وفق نوع المدخلات.",
      "promptEn": "Which overloaded version runs?",
      "explainEn": "The first uses int and the second uses double, based on the argument types."
    },
    {
      "id": "o13",
      "ch": 3,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "System.out.println(Math.sqrt(16));\nSystem.out.println(Math.pow(3,4));",
      "answer": "4.0\n81.0",
      "explain": "الميثودز تعيدان double ولذلك .0 تظهر.",
      "promptEn": "Write the output.",
      "explainEn": "Both methods return double, so .0 appears."
    },
    {
      "id": "o14",
      "ch": 3,
      "type": "output",
      "prompt": "افترض استيراد ArrayList. اكتب الناتج.",
      "code": "ArrayList<String> a = new ArrayList<String>();\na.add(\"Apple\");\na.add(\"Orange\");\na.add(\"Banana\");\na.remove(1);\nSystem.out.println(a);\nSystem.out.println(a.size());",
      "answer": "[Apple, Banana]\n2",
      "explain": "الموقع 1 هو Orange، ويبقى عنصران.",
      "promptEn": "Assume ArrayList is imported. Write the output.",
      "explainEn": "Index 1 contains Orange; two elements remain."
    },
    {
      "id": "o15",
      "ch": 3,
      "type": "output",
      "prompt": "افترض استيراد ArrayList. اكتب الناتج.",
      "code": "ArrayList<String> a = new ArrayList<String>();\na.add(\"Java\");\nSystem.out.println(a.contains(\"Java\"));\na.clear();\nSystem.out.println(a.size());",
      "answer": "true\n0",
      "explain": "Java موجودة أولًا، ثم clear تزيل كل العناصر.",
      "promptEn": "Assume ArrayList is imported. Write the output.",
      "explainEn": "Java is initially present, then clear removes all elements."
    },
    {
      "id": "o16",
      "ch": 4,
      "type": "output",
      "prompt": "فكرة مثال 1: اكتب الناتج.",
      "code": "class Animal { void eat(){System.out.println(\"Animal eats\");} }\nclass Dog extends Animal { void bark(){System.out.println(\"Dog barks\");} }\n// Inside main:\nDog d = new Dog();\nd.eat();\nd.bark();",
      "answer": "Animal eats\nDog barks",
      "explain": "eat موروثة؛ bark خاصة بالابن.",
      "promptEn": "Example 1 concept: write the output.",
      "explainEn": "eat is inherited; bark is defined by the subclass."
    },
    {
      "id": "o17",
      "ch": 4,
      "type": "output",
      "prompt": "فكرة مثال 6: اكتب الناتج.",
      "code": "class Animal { void eat(){System.out.println(\"Animal eats\");} }\nclass Dog extends Animal {\n void eat(){System.out.println(\"Dog eats\");}\n void bark(){System.out.println(\"Dog barks\");}\n}\n// Inside main:\nDog d = new Dog();\nd.eat();\nd.bark();",
      "answer": "Dog eats\nDog barks",
      "explain": "الابن أعاد تعريف eat، فتعمل نسخته.",
      "promptEn": "Example 6 concept: write the output.",
      "explainEn": "The subclass overrides eat, so its version runs."
    },
    {
      "id": "o18",
      "ch": 4,
      "type": "output",
      "prompt": "اكتب الناتج مع super.",
      "code": "class Animal { void eat(){System.out.println(\"Animal eats\");} }\nclass Dog extends Animal {\n void eat(){\n  super.eat();\n  System.out.println(\"Dog eats\");\n }\n}\n// Inside main:\nnew Dog().eat();",
      "answer": "Animal eats\nDog eats",
      "explain": "استدعاء نسخة الأب صريح قبل طباعة الابن.",
      "promptEn": "Write the output with super.",
      "explainEn": "The superclass version is explicitly called before the subclass prints its message."
    },
    {
      "id": "o19",
      "ch": 4,
      "type": "output",
      "prompt": "فكرة مثال 4: اكتب النتائج الثلاث.",
      "code": "class Animal { }\nclass Dog extends Animal { }\n// Inside main:\nAnimal a = new Animal();\nDog d = new Dog();\nSystem.out.println(d instanceof Dog);\nSystem.out.println(d instanceof Animal);\nSystem.out.println(a instanceof Dog);",
      "answer": "true\ntrue\nfalse",
      "explain": "Dog نوع من Animal؛ Object Animal العادي ليس Dog.",
      "promptEn": "Example 4 concept: write the three results.",
      "explainEn": "A Dog is an Animal; an ordinary Animal object is not a Dog."
    },
    {
      "id": "o20",
      "ch": 4,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "class Animal { }\nclass Dog extends Animal { }\nclass Puppy extends Dog { }\n// Inside main:\nPuppy p = new Puppy();\nSystem.out.println(p instanceof Puppy);\nSystem.out.println(p instanceof Dog);\nSystem.out.println(p instanceof Animal);",
      "answer": "true\ntrue\ntrue",
      "explain": "Puppy من نوع كلاسه وأبيه وجده.",
      "promptEn": "Write the output.",
      "explainEn": "Puppy is an instance of its own class, its parent, and its grandparent."
    },
    {
      "id": "o21",
      "ch": 4,
      "type": "output",
      "prompt": "اكتب الناتج أو ERROR.",
      "code": "final class Animal { }\nclass Dog extends Animal { }\n// Inside main:\nSystem.out.println(\"Done\");",
      "answer": "ERROR",
      "explain": "لا يمكن Inheritance من كلاس final، فلا يصل البرنامج إلى التشغيل.",
      "promptEn": "Write the output or ERROR.",
      "explainEn": "A final class cannot be extended, so the program never runs."
    },
    {
      "id": "o22",
      "ch": 4,
      "type": "output",
      "prompt": "اكتب الناتج أو ERROR.",
      "code": "class Animal { void eat(){} }\nclass Dog extends Animal { void bark(){} }\n// Inside main:\nAnimal a = new Animal();\na.bark();",
      "answer": "ERROR",
      "explain": "Animal لا يملك bark؛ الأب لا يرث ميثودز الابن.",
      "promptEn": "Write the output or ERROR.",
      "explainEn": "Animal has no bark method; a superclass does not inherit subclass methods."
    },
    {
      "id": "o23",
      "ch": 4,
      "type": "output",
      "prompt": "ترتيب الأسطر مهم. اكتب الناتج.",
      "code": "class A { void show(){System.out.println(\"A\");} }\nclass B extends A {\n void show(){\n  System.out.println(\"B\");\n  super.show();\n }\n}\n// Inside main:\nnew B().show();",
      "answer": "B\nA",
      "explain": "طباعة B قبل استدعاء الأب، لذلك الناتج B ثم A.",
      "promptEn": "Line order matters. Write the output.",
      "explainEn": "B is printed before the superclass call, so B appears before A."
    },
    {
      "id": "o24",
      "ch": 4,
      "type": "output",
      "prompt": "اكتب الناتج.",
      "code": "class Animal { void eat(){System.out.println(\"Eat\");} }\nclass Dog extends Animal { void bark(){System.out.println(\"Bark\");} }\nclass Puppy extends Dog { void play(){System.out.println(\"Play\");} }\n// Inside main:\nPuppy p = new Puppy();\np.eat(); p.bark(); p.play();",
      "answer": "Eat\nBark\nPlay",
      "explain": "Puppy يستخدم ميثودز المستويات الثلاثة.",
      "promptEn": "Write the output.",
      "explainEn": "Puppy uses methods from all three levels."
    }
  ],
  "writing": [
    {
      "id": "w1",
      "ch": 1,
      "type": "code",
      "title": "أنشئ Object طالب",
      "prompt": "اكتب داخل main Object Student اسمه s، عيّن name إلى Fahad ثم اطبع s.name. افترض وجود الكلاس وField String name المتاح.",
      "starter": "",
      "solution": "Student s = new Student();\ns.name = \"Fahad\";\nSystem.out.println(s.name);",
      "checks": [
        [
          "إنشاء Student باسم s",
          "Student\\s+s\\s*=\\s*new\\s+Student\\s*\\(\\s*\\)"
        ],
        [
          "تعيين الاسم",
          "s\\.name\\s*=\\s*\"Fahad\""
        ],
        [
          "طباعة Field",
          "System\\.out\\.println\\s*\\(\\s*s\\.name\\s*\\)"
        ]
      ],
      "hint": "ابدأ بالنوع ثم اسم المرجع ثم new.",
      "titleEn": "Create a Student object",
      "promptEn": "Inside main, create a Student object named s, set name to Fahad, then print s.name. Assume the class and an accessible String name field exist.",
      "hintEn": "Start with the type, reference name, then new.",
      "checksEn": [
        "Create Student named s",
        "Assign the name",
        "Print the field"
      ]
    },
    {
      "id": "w2",
      "ch": 2,
      "type": "code",
      "title": "ميثود مجموع",
      "prompt": "اكتب ميثود static اسمها sum تعيد int وتستقبل int a وint b، وتعيد مجموعهما.",
      "starter": "",
      "solution": "static int sum(int a, int b) {\n    return a + b;\n}",
      "checks": [
        [
          "Return type وstatic",
          "static\\s+int\\s+sum\\s*\\("
        ],
        [
          "Parameters صحيحان",
          "int\\s+a\\s*,\\s*int\\s+b"
        ],
        [
          "إرجاع المجموع",
          "return\\s+(?:a\\s*\\+\\s*b|b\\s*\\+\\s*a)\\s*;"
        ]
      ],
      "hint": "return تعيد القيمة؛ لا تحتاج println.",
      "titleEn": "A sum method",
      "promptEn": "Write a static method named sum that returns int, accepts int a and int b, and returns their sum.",
      "hintEn": "return returns the value; println is not needed.",
      "checksEn": [
        "Return type and static",
        "Two correct parameters",
        "Return the sum"
      ]
    },
    {
      "id": "w3",
      "ch": 2,
      "type": "code",
      "title": "تغليف العمر",
      "prompt": "اكتب class Person بField private int age، وpublic getter اسمه getAge وsetter اسمه setAge(int age).",
      "starter": "",
      "solution": "class Person {\n    private int age;\n    public int getAge() { return age; }\n    public void setAge(int age) { this.age = age; }\n}",
      "checks": [
        [
          "كلاس وField خاص",
          "class\\s+Person[\\s\\S]*private\\s+int\\s+age"
        ],
        [
          "Getter يعيد Field",
          "public\\s+int\\s+getAge\\s*\\(\\s*\\)\\s*\\{\\s*return\\s+(?:this\\.)?age\\s*;"
        ],
        [
          "Setter يعيّن Field",
          "public\\s+void\\s+setAge\\s*\\(\\s*int\\s+age\\s*\\)\\s*\\{\\s*this\\.age\\s*=\\s*age\\s*;"
        ]
      ],
      "hint": "this.age تميز Field عن Parameter بالاسم نفسه.",
      "titleEn": "Encapsulate age",
      "promptEn": "Write class Person with a private int age field, a public getter named getAge, and a setter named setAge(int age).",
      "hintEn": "this.age distinguishes the field from the parameter with the same name.",
      "checksEn": [
        "Class and private field",
        "Getter returns the field",
        "Setter assigns the field"
      ]
    },
    {
      "id": "w4",
      "ch": 2,
      "type": "code",
      "title": "حمّل الميثود",
      "prompt": "اكتب نسختين static من add: الأولى تستقبل int a وint b وتعيد int، والثانية double a وdouble b وتعيد double. كلتاهما تعيد a+b.",
      "starter": "",
      "solution": "static int add(int a,int b){ return a+b; }\nstatic double add(double a,double b){ return a+b; }",
      "checks": [
        [
          "نسخة int",
          "static\\s+int\\s+add\\s*\\(\\s*int\\s+a\\s*,\\s*int\\s+b\\s*\\)\\s*\\{\\s*return\\s+a\\s*\\+\\s*b\\s*;"
        ],
        [
          "نسخة double",
          "static\\s+double\\s+add\\s*\\(\\s*double\\s+a\\s*,\\s*double\\s+b\\s*\\)\\s*\\{\\s*return\\s+a\\s*\\+\\s*b\\s*;"
        ]
      ],
      "hint": "نفس الاسم؛ قائمة أنواع Parameters مختلفة.",
      "titleEn": "Overload a method",
      "promptEn": "Write two static add methods: one accepts int a and int b and returns int; the other accepts double a and double b and returns double. Both return a+b.",
      "hintEn": "Use the same name with different parameter type lists.",
      "checksEn": [
        "int version",
        "double version"
      ]
    },
    {
      "id": "w5",
      "ch": 3,
      "type": "code",
      "title": "قائمة الفواكه",
      "prompt": "اكتب import لـ ArrayList، ثم مقطعًا داخل main ينشئ ArrayList<String> باسم fruits ويضيف Apple ثم يطبع الحجم.",
      "starter": "",
      "solution": "import java.util.ArrayList;\n// Inside main:\nArrayList<String> fruits = new ArrayList<>();\nfruits.add(\"Apple\");\nSystem.out.println(fruits.size());",
      "checks": [
        [
          "الاستيراد",
          "import\\s+java\\.util\\.(?:ArrayList|\\*)\\s*;"
        ],
        [
          "إنشاء القائمة",
          "ArrayList\\s*<\\s*String\\s*>\\s+fruits\\s*=\\s*new\\s+ArrayList\\s*<\\s*(?:String)?\\s*>\\s*\\(\\s*\\)"
        ],
        [
          "الإضافة وطباعة الحجم",
          "fruits\\.add\\s*\\(\\s*\"Apple\"\\s*\\)\\s*;[\\s\\S]*System\\.out\\.println\\s*\\(\\s*fruits\\.size\\s*\\(\\s*\\)\\s*\\)"
        ]
      ],
      "hint": "الحجم باستخدام size() وليس length.",
      "titleEn": "A fruit list",
      "promptEn": "Write the ArrayList import, then code inside main that creates an ArrayList<String> named fruits, adds Apple, and prints the size.",
      "hintEn": "Use size(), not length.",
      "checksEn": [
        "Import",
        "Create the list",
        "Add and print the size"
      ]
    },
    {
      "id": "w6",
      "ch": 4,
      "type": "code",
      "title": "مثال 1 من الذاكرة",
      "prompt": "اكتب class Animal بميثود void eat تطبع Eat، ثم class Dog يرث منه ويضيف void bark تطبع Bark.",
      "starter": "",
      "solution": "class Animal {\n    void eat() { System.out.println(\"Eat\"); }\n}\nclass Dog extends Animal {\n    void bark() { System.out.println(\"Bark\"); }\n}",
      "checks": [
        [
          "ميثود الأب",
          "class\\s+Animal[\\s\\S]*void\\s+eat\\s*\\(\\s*\\)[\\s\\S]*System\\.out\\.println\\s*\\(\\s*\"Eat\"\\s*\\)"
        ],
        [
          "وراثة Dog",
          "class\\s+Dog\\s+extends\\s+Animal"
        ],
        [
          "ميثود الابن",
          "class\\s+Dog[\\s\\S]*void\\s+bark\\s*\\(\\s*\\)[\\s\\S]*System\\.out\\.println\\s*\\(\\s*\"Bark\"\\s*\\)"
        ]
      ],
      "hint": "extends بين اسم الابن واسم الأب.",
      "titleEn": "Example 1 from memory",
      "promptEn": "Write class Animal with void eat() that prints Eat, then class Dog that extends it and adds void bark() that prints Bark.",
      "hintEn": "extends goes between the subclass and superclass names.",
      "checksEn": [
        "Superclass method",
        "Dog inheritance",
        "Subclass method"
      ]
    },
    {
      "id": "w7",
      "ch": 4,
      "type": "code",
      "title": "مثال 6: Override",
      "prompt": "افترض وجود Animal بميثود void eat(). اكتب Dog يرث Animal ويعيد تعريف eat لتطبع Dog eats.",
      "starter": "",
      "solution": "class Dog extends Animal {\n    @Override\n    void eat() {\n        System.out.println(\"Dog eats\");\n    }\n}",
      "checks": [
        [
          "تعريف Inheritance",
          "class\\s+Dog\\s+extends\\s+Animal"
        ],
        [
          "نفس توقيع الميثود",
          "void\\s+eat\\s*\\(\\s*\\)"
        ],
        [
          "سلوك الابن",
          "System\\.out\\.println\\s*\\(\\s*\"Dog eats\"\\s*\\)"
        ]
      ],
      "hint": "نفس الاسم وParameters؛ لا تغيّر eat إلى اسم جديد.",
      "titleEn": "Example 6: overriding",
      "promptEn": "Assume Animal has void eat(). Write Dog extending Animal and override eat to print Dog eats.",
      "hintEn": "Keep the same name and parameters; do not rename eat.",
      "checksEn": [
        "Declare inheritance",
        "Same method signature",
        "Subclass behavior"
      ]
    },
    {
      "id": "w8",
      "ch": 4,
      "type": "code",
      "title": "أضف super",
      "prompt": "اكتب Dog يرث Animal ويعيد تعريف void eat() ليستدعي نسخة الأب أولًا، ثم يطبع Dog eats.",
      "starter": "",
      "solution": "class Dog extends Animal {\n    void eat() {\n        super.eat();\n        System.out.println(\"Dog eats\");\n    }\n}",
      "checks": [
        [
          "Inheritance وOverriding",
          "class\\s+Dog\\s+extends\\s+Animal[\\s\\S]*void\\s+eat\\s*\\(\\s*\\)"
        ],
        [
          "استدعاء الأب",
          "super\\.eat\\s*\\(\\s*\\)\\s*;"
        ],
        [
          "الأب قبل طباعة الابن",
          "super\\.eat\\s*\\(\\s*\\)\\s*;[\\s\\S]*System\\.out\\.println\\s*\\(\\s*\"Dog eats\"\\s*\\)"
        ]
      ],
      "hint": "super.eat(); تأتي قبل println.",
      "titleEn": "Add super",
      "promptEn": "Write Dog extending Animal and override void eat() to call the superclass version first, then print Dog eats.",
      "hintEn": "super.eat(); comes before println.",
      "checksEn": [
        "Inheritance and overriding",
        "Call the superclass",
        "Superclass call before subclass output"
      ]
    },
    {
      "id": "w9",
      "ch": 4,
      "type": "code",
      "title": "سلسلة المستويات",
      "prompt": "افترض وجود Animal. اكتب Dog يرث Animal ثم Puppy يرث Dog. يمكن ترك جسم الكلاسين فارغًا.",
      "starter": "",
      "solution": "class Dog extends Animal { }\nclass Puppy extends Dog { }",
      "checks": [
        [
          "المستوى الأول",
          "class\\s+Dog\\s+extends\\s+Animal\\s*\\{"
        ],
        [
          "المستوى الثاني",
          "class\\s+Puppy\\s+extends\\s+Dog\\s*\\{"
        ]
      ],
      "hint": "Puppy يرث Dog مباشرة ويحصل على Animal عبره.",
      "titleEn": "A multilevel chain",
      "promptEn": "Assume Animal exists. Write Dog extending Animal, then Puppy extending Dog. Both class bodies may be empty.",
      "hintEn": "Puppy directly extends Dog and indirectly inherits from Animal.",
      "checksEn": [
        "First level",
        "Second level"
      ]
    },
    {
      "id": "w10",
      "ch": 4,
      "type": "code",
      "title": "فحص النوع",
      "prompt": "داخل main: أنشئ Dog اسمه d، ثم اطبع نتيجة فحص هل d من نوع Animal باستخدام instanceof. افترض أن Dog يرث Animal.",
      "starter": "",
      "solution": "Dog d = new Dog();\nSystem.out.println(d instanceof Animal);",
      "checks": [
        [
          "إنشاء Dog",
          "Dog\\s+d\\s*=\\s*new\\s+Dog\\s*\\(\\s*\\)"
        ],
        [
          "طباعة فحص النوع",
          "System\\.out\\.println\\s*\\(\\s*d\\s+instanceof\\s+Animal\\s*\\)"
        ]
      ],
      "hint": "instanceof بين Object والنوع؛ الناتج true.",
      "titleEn": "Check the type",
      "promptEn": "Inside main, create a Dog named d, then print whether d is an Animal using instanceof. Assume Dog extends Animal.",
      "hintEn": "instanceof goes between the object and the type; the result is true.",
      "checksEn": [
        "Create Dog",
        "Print the type check"
      ]
    }
  ]
};
window.MARJAA_TERMS=[["Object-Oriented Programming","البرمجة الكائنية"],["Procedural Programming","البرمجة الإجرائية"],["Built-in Packages","الحزم الجاهزة"],["User-defined Packages","الحزم التي ينشئها المبرمج"],["Access Modifiers","معدّلات الوصول"],["Access Modifier","معدّل الوصول"],["Method Overloading","التحميل الزائد للدوال"],["Method Overriding","إعادة تعريف الدوال"],["Multilevel Inheritance","الوراثة متعددة المستويات"],["Hierarchical Inheritance","الوراثة الهرمية"],["Variable Scope","نطاق المتغير"],["Return type","نوع الإرجاع"],["Return value","القيمة المعادة"],["Parameter list","قائمة المعاملات"],["Getter Methods","دوال القراءة"],["Constructor","الباني"],["Constructors","البناة"],["Superclass","الكلاس الأب"],["Subclass","الكلاس الابن"],["Parameters","المعاملات"],["Parameter","المعامل"],["Arguments","القيم المرسلة"],["Argument","القيمة المرسلة"],["Objects","الكائنات"],["Object","الكائن"],["Fields","الحقول"],["Field","الحقل"],["Attributes","السمات"],["Methods","الدوال"],["Method","الدالة"],["Variables","المتغيرات"],["Variable","المتغير"],["Packages","الحزم"],["Package","الحزمة"],["Encapsulation","التغليف"],["Inheritance","الوراثة"],["Overloading","التحميل الزائد"],["Overriding","إعادة التعريف"],["Getter","دالة القراءة"],["Setter","دالة التعيين"],["Class","الكلاس"],["Scope","النطاق"],["static","ساكنة"],["private","خاصة"],["public","عامة"],["protected","محمية"],["default","افتراضية"],["final","نهائية"],["this","الكائن الحالي"],["super","مرجع الأب"],["extends","يرث من"],["instanceof","فحص النوع"],["boolean","قيمة منطقية"],["void","دون قيمة معادة"],["return","إرجاع القيمة"],["new","إنشاء كائن"],["Read-only","للقراءة فقط"],["Write-only","للكتابة فقط"],["ArrayList","القائمة المتغيرة"],["Scanner","قارئ المدخلات"],["FileWriter","كاتب الملفات"],["IOException","استثناء الإدخال والإخراج"],["File","تمثيل مسار الملف"],["String","نص"],["Integer","عدد صحيح مغلّف"],["Math","أدوات الرياضيات"],["System","أدوات النظام"],["Date","التاريخ"],["import","استيراد"],["package","تعريف الحزمة"],["javac","أمر الترجمة"],["java.lang","الحزمة الأساسية"],["java.util","حزمة الأدوات"],["java.io","حزمة الملفات"],["println","طباعة سطر"],["main","الدالة الرئيسية"],["size()","دالة عدد العناصر"],["size","عدد العناصر"],["add()","دالة الإضافة"],["add","الإضافة"],["get()","دالة قراءة عنصر"],["get","قراءة عنصر"],["remove()","دالة الحذف"],["remove","حذف عنصر"],["clear()","دالة حذف الجميع"],["clear","حذف الجميع"],["contains","فحص وجود عنصر"],["write","الكتابة"],["close","الإغلاق"],["try-catch","محاولة التنفيذ ومعالجة الخطأ"],["Code reuse","إعادة استخدام الكود"],["Organization","التنظيم"],["Extensibility","قابلية التوسّع"],["is-a","هو نوع من"],["one-to-many","واحد إلى متعدد"],["Declaration","إعلان المتغير"],["Instantiation","إنشاء الكائن"],["Initialization","تهيئة الكائن"],["java","أمر التشغيل"],["-d","خيار تحديد مجلد الناتج"]];
