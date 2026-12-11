/* Supplied Lectures 5–6. Extend the existing Java course before registration. */
(()=>{
'use strict';
const c=window.COURSE;
c.chapters.push(
 {id:5,title:'تعدد الأشكال والكلاسات المتداخلة والتجريد',en:'Polymorphism, Nested Classes & Abstraction',desc:'ميّز التحميل الزائد وإعادة التعريف، وأنشئ الكلاسات الداخلية وافهم التجريد.',descEn:'Distinguish overloading and overriding, create nested objects and understand abstraction.',minutes:30,source:'Lecture_05.pdf'},
 {id:6,title:'الواجهات والعقود والدوال الافتراضية',en:'Interfaces, Contracts & Default Methods',desc:'طبّق الواجهات ووراثتها المفردة والمتعددة واستخدم الدوال الافتراضية.',descEn:'Implement interfaces, single and multiple interface inheritance, and default methods.',minutes:30,source:'Lecture_06.pdf'}
);
const source=(ch,from,to=from)=>({documentId:'java-lecture-'+ch,href:`docs/csc2302/lecture-0${ch}.pdf`,from,to});
const samples={
 overload:`class Shapes {
    void area() { System.out.println("Find the area"); }
    void area(int r) { System.out.println(3.14 * r * r); }
    void area(double b, double h) { System.out.println(0.5 * b * h); }
    void area(int l, int w) { System.out.println(l * w); }
}
public class Main {
    public static void main(String[] args) {
        Shapes s = new Shapes();
        s.area();
        s.area(5);
        s.area(6.0, 1.2);
        s.area(6, 2);
    }
}`,
 override:`class Vehicle {
    void run() { System.out.println("Vehicle is moving."); }
}
class Car1 extends Vehicle {
    @Override
    void run() { System.out.println("Car is running safely."); }
}
public class Main {
    public static void main(String[] args) {
        Vehicle v = new Car1();
        v.run();
    }
}`,
 inner:`class OuterClass {
    int x = 10;
    class InnerClass {
        int y = 8;
        int total() { return x + y; }
    }
}
public class Main {
    public static void main(String[] args) {
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        System.out.println(inner.total());
    }
}`,
 nested:`class OuterClass {
    int x = 10;
    static class InnerClass { int y = 8; }
}
public class Main {
    public static void main(String[] args) {
        OuterClass.InnerClass inner = new OuterClass.InnerClass();
        System.out.println(inner.y);
    }
}`,
 abstract:`abstract class Animal {
    abstract void eat();
    void sleep() { System.out.println("Zzz"); }
}
class Dog extends Animal {
    @Override
    void eat() { System.out.println("This Dog Eats."); }
}
public class Main {
    public static void main(String[] args) {
        Dog dog1 = new Dog();
        dog1.eat();
        dog1.sleep();
    }
}`,
 basic:`interface Animal {
    void eat();
    void sound();
}
class Dog implements Animal {
    public void eat() { System.out.println("This dog eats fish."); }
    public void sound() { System.out.println("This dog barks."); }
}
public class Main {
    public static void main(String[] args) {
        Dog dog1 = new Dog();
        dog1.eat();
        dog1.sound();
    }
}`,
 multiple:`interface Animal { void eat(); }
interface Dog { void sound(); }
class Puppy implements Animal, Dog {
    public void eat() { System.out.println("This puppy eats kibble."); }
    public void sound() { System.out.println("This puppy grunts."); }
}
public class Main {
    public static void main(String[] args) {
        Puppy puppy1 = new Puppy();
        puppy1.eat();
        puppy1.sound();
    }
}`,
 extending:`interface Animal { void eat(); }
interface Dog extends Animal { void sound(); }
class Puppy implements Dog {
    public void eat() { System.out.println("This puppy eats kibble."); }
    public void sound() { System.out.println("This puppy grunts."); }
}
public class Main {
    public static void main(String[] args) {
        Puppy puppy1 = new Puppy();
        puppy1.eat();
        puppy1.sound();
    }
}`,
 extendingMultiple:`interface Animal { void eat(); }
interface Mammals { void sound(); }
interface Dog extends Animal, Mammals { void sleep(); }
class Puppy implements Dog {
    public void eat() { System.out.println("This puppy eats kibble."); }
    public void sound() { System.out.println("This puppy grunts."); }
    public void sleep() { System.out.println("This puppy zzz."); }
}
public class Main {
    public static void main(String[] args) {
        Puppy puppy1 = new Puppy();
        puppy1.eat();
        puppy1.sound();
        puppy1.sleep();
    }
}`,
 defaults:`interface Animal {
    void eat();
    default void sound() { System.out.println("This animal makes noise."); }
}
class Dog implements Animal {
    public void eat() { System.out.println("This animal eats."); }
}
public class Main {
    public static void main(String[] args) {
        Dog dog1 = new Dog();
        dog1.eat();
        dog1.sound();
    }
}`
};
function lesson(id,ch,from,to,title,en,definitionAr,definitionEn,body,bodyEn,code,steps,stepsEn,tip,tipEn,extra={}){
 const ref=source(ch,from,to);
 c.lessons.push({id:'csc56-'+id,ch,title,en,definitionAr,definitionEn,body,bodyEn,code:code||'',steps,stepsEn,tip,tipEn,source:ref,sourcePages:Array.from({length:to-from+1},(_,i)=>from+i),readingBlocks:extra.readingBlocks||[],...extra});
}
lesson('polymorphism',5,2,3,'فكرة تعدد الأشكال','Polymorphism',
'الاسم أو التعامل نفسه يمكن أن يؤدي إلى سلوك مختلف بحسب المعاملات أو نوع الكائن.','The same name or interaction can select different behavior according to arguments or the object type.',
'تعدد الأشكال يزيد المرونة وإعادة الاستخدام. تعرض المحاضرة التحميل الزائد الذي يحدده المترجم، وإعادة التعريف التي يختار تنفيذها وقت التشغيل وفق الكائن الفعلي.','Polymorphism supports flexibility and reuse. The lecture covers overload selection by the compiler and overridden instance-method dispatch at runtime based on the actual object.',
'', ['افحص المعاملات لاكتشاف التحميل الزائد.','افحص الوراثة والكائن الفعلي لفهم إعادة التعريف.'],['Inspect parameters to recognize overloading.','Inspect inheritance and the actual object to understand overriding.'],
'تشابه اسم الدالة وحده لا يثبت أن العلاقة إعادة تعريف.','A shared method name alone does not establish overriding.');
lesson('overload',5,4,7,'التحميل الزائد ومساحات الأشكال','Method Overloading & Shape Areas',
'تعريف دوال بالاسم نفسه وقوائم معاملات مختلفة.','Declaring methods with the same name and different parameter lists.',
'تحدد المعاملات الدالة المطلوبة: دون معاملات تظهر رسالة؛ int واحد للدائرة؛ double اثنان للمثلث؛ int اثنان للمستطيل. تغيير نوع الإرجاع وحده لا يكفي لتمييز دالتين.','Arguments select the overload: none prints a prompt, one int computes a circle, two doubles a triangle, and two ints a rectangle. A return-type change alone cannot distinguish two methods.',
samples.overload,['area(5) تستخدم نسخة الدائرة وتعطي 78.5.','area(6.0,1.2) تستخدم نسخة المثلث وتعطي تقريبًا 3.6.','area(6,2) تستخدم نسخة المستطيل وتعطي 12.'],['area(5) selects the circle overload and prints 78.5.','area(6.0,1.2) selects the triangle overload and yields about 3.6.','area(6,2) selects the rectangle overload and prints 12.'],
'السلايد يقرب ناتج المثلث إلى 3.60؛ الطباعة العادية للكسور قد تظهر 3.5999999999999996. يتطلب عرض منزلتين تنسيقًا.','The slide rounds the triangle result to 3.60; ordinary floating-point output may show 3.5999999999999996. Two fixed decimal places require formatting.');
lesson('override',5,8,10,'إعادة التعريف وحركة السيارة','Method Overriding & Runtime Dispatch',
'يعطي الكلاس الابن تنفيذًا خاصًا لدالة كائن موروثة ذات توقيع مطابق ونوع إرجاع متوافق.','A subclass supplies its own implementation of an inherited instance method with a matching signature and compatible return type.',
'Vehicle تعرف run، وCar1 تعيد تعريفها. السلايد ينشئ Car1 مباشرة. المثال المرتب هنا يستخدم أيضًا مرجع Vehicle لكائن Car1 لإبراز أن تنفيذ run يتبع الكائن الفعلي، فيطبع Car is running safely.','Vehicle defines run and Car1 overrides it. The slide directly creates Car1. This organized example also uses a Vehicle reference to a Car1 object to show that run dispatch follows the actual object and prints Car is running safely.',
samples.override,['حدد دالة الأب ودالة الابن بالتوقيع نفسه.','تتبع new لتعرف نوع الكائن الفعلي.','نفذ run الخاصة بالسيارة.'],['Locate matching parent and child method signatures.','Trace new to identify the actual object type.','Execute the car implementation of run.'],
'تغيير معاملات دالة الابن يجعلها تحميلًا زائدًا بدل إعادة تعريف نفس الدالة. @Override تكشف أخطاء التوقيع.','Changing the child parameter list overloads rather than overrides that method. @Override helps detect signature mistakes.');
lesson('inner',5,11,15,'الكلاس الداخلي غير الساكن','Non-static Inner Class',
'كلاس متداخل يرتبط كائنه بكائن من الكلاس الخارجي.','A nested class whose instance is associated with an enclosing-class instance.',
'أنشئ OuterClass أولًا ثم استخدم outer.new InnerClass(). في المثال x=10 وy=8؛ الجمع يعطي 18. أضفنا total لتوضيح وصول الداخلي مباشرة إلى x الخاصة بكائنه الخارجي.','Create OuterClass first, then use outer.new InnerClass(). With x=10 and y=8 the sum is 18. The added total method demonstrates direct inner-class access to its enclosing object’s x.',
samples.inner,['أنشئ كائن الخارجي outer.','أنشئ الداخلي المرتبط به باستعمال outer.new.','اقرأ بيانات الكائنين أو استدع total.'],['Create the outer object.','Create its inner object using outer.new.','Read their fields or call total.'],
'الداخلي يصل لأعضاء الخارجي حتى الخاصة. عبارة السلايد عن عدم وصول الخارجي للداخلي ليست منعًا مطلقًا؛ يمكنه استعمال كائن من الداخلي للوصول لأعضائه.','An inner class can access even private enclosing members. The slide’s statement about the outer class is not an absolute prohibition: the outer class can access inner members through an inner object.');
lesson('static-nested',5,16,17,'الكلاس المتداخل الساكن','Static Nested Class',
'كلاس متداخل معلن static ولا يتطلب إنشاء كائن خارجي لإنشائه.','A nested class declared static that does not require an enclosing instance for construction.',
'الصيغة new OuterClass.InnerClass() تنشئ الداخلي دون myOuter. y متغير كائن داخل هذا الكلاس وقيمته 8. static على الكلاس المتداخل لا تجعل كل متغيراته static.','new OuterClass.InnerClass() constructs the nested object without myOuter. Its instance field y is 8. Declaring the nested class static does not make all of its fields static.',
samples.nested,['اكتب اسم النوع OuterClass.InnerClass.','أنشئه باستخدام new مع اسم النوع الكامل.','اقرأ inner.y فيكون الناتج 8.'],['Name the type OuterClass.InnerClass.','Construct it with new and its qualified type.','Read inner.y to print 8.'],
'لا يصل مباشرة إلى متغيرات كائن خارجي مثل x دون مرجع له؛ يستطيع الوصول لأعضاء الخارج static، أو لأعضاء كائن عبر مرجع.','It cannot directly use enclosing instance fields such as x without an object reference; it can access enclosing static members or use instance members through a reference.');
lesson('abstract-class',5,18,19,'التجريد والكلاس المجرد','Abstraction & Abstract Classes',
'التجريد يظهر السلوك المطلوب ويخفي تفاصيل تنفيذه، والكلاس المجرد أساس لا تنشأ منه كائنات مباشرة.','Abstraction exposes required behavior while hiding implementation details; an abstract class is a base that cannot be instantiated directly.',
'abstract class Student يعلن أساسًا يمكن للأبناء وراثته. new Student() غير مسموح إذا كان Student مجردًا. الكلاس المجرد قد يجمع بيانات ودوال جاهزة ودوال مجردة.','abstract class Student declares a base subclasses can extend. new Student() is invalid while Student is abstract. An abstract class may combine state, concrete methods and abstract methods.',
samples.abstract,['حدد abstract على تعريف Animal.','أنشئ Dog غير المجرد بدل Animal.','استخدم السلوك الموروث والمنفذ من كائن Dog.'],['Identify abstract on Animal.','Construct concrete Dog rather than Animal.','Use inherited and implemented behavior through Dog.'],
'وجود abstract method يفرض abstract على الكلاس؛ لكن الكلاس المجرد ليس ملزمًا بوجود دالة مجردة.','An abstract method requires an abstract class, but an abstract class need not contain an abstract method.');
lesson('abstract-method',5,20,23,'الدالة المجردة ومثال الحيوان','Abstract Methods & Animal Example',
'دالة مجردة تحدد التوقيع وتنتهي بفاصلة منقوطة دون جسم.','An abstract method declares a signature and ends in a semicolon without a body.',
'Animal تفرض eat وتوفر sleep جاهزة. Dog تنفذ eat؛ عند الاستدعاء تطبع This Dog Eats. ثم sleep الموروثة تطبع Zzz. يجب على الابن غير المجرد توفير تنفيذ للدوال المجردة المتبقية.','Animal requires eat and supplies sleep. Dog implements eat; the calls print This Dog Eats. followed by inherited sleep printing Zzz. A concrete subclass must provide implementations for all remaining abstract methods.',
samples.abstract,['اكتب abstract void eat(); في الأب.','نفذ eat بجسم داخل Dog.','استدع eat ثم sleep من dog1.'],['Declare abstract void eat(); in the parent.','Implement eat with a body in Dog.','Call eat then sleep through dog1.'],
'الدالة المجردة ليس لها جسم {}؛ والدالة الجاهزة sleep لا تحتاج أن يعيد الابن كتابتها.','An abstract method has no {} body; a subclass need not rewrite the concrete sleep method.');
lesson('interface',6,2,7,'الواجهة وتنفيذ العقد','Interface Contract & Implementation',
'واجهة تحدد سلوكًا يلتزم الكلاس المنفذ بتوفيره.','An interface specifies behavior that an implementing class must provide.',
'Animal تعلن eat وsound دون جسم، وDog implements Animal توفرهما public. هاتان الدالتان المجردتان في الواجهة public abstract ضمنيًا؛ تقليل الرؤية في التنفيذ غير مسموح.','Animal declares bodyless eat and sound; Dog implements Animal and provides public implementations. These abstract interface methods are implicitly public abstract; implementations cannot reduce their visibility.',
samples.basic,['عرّف الواجهة بكلمة interface.','اربط الكلاس بها باستخدام implements.','نفذ eat وsound بصلاحية public ثم استدعهما.'],['Declare the interface using interface.','Connect the class using implements.','Implement public eat and sound, then call them.'],
'لا تنشئ new Animal() من الواجهة نفسها. القول إن كل دوال الواجهات مجردة تبسيط؛ ستتعلم هنا استثناء default ذي الجسم.','Do not instantiate the interface with new Animal(). Saying all interface methods are abstract is a simplification; this lecture also covers default methods with bodies.');
lesson('multiple-interfaces',6,8,11,'تطبيق واجهتين في كلاس','Implementing Multiple Interfaces',
'يمكن للكلاس تطبيق عدة واجهات مفصولة بفواصل.','A class can implement multiple comma-separated interfaces.',
'Animal تطلب eat وDog تطلب sound. Puppy implements Animal, Dog تجمع الالتزامين وتنفذ الدالتين. في هذا المثال Dog واجهة، بخلاف الكلاس المسمى Dog في أمثلة أخرى مستقلة.','Animal requires eat and Dog requires sound. Puppy implements Animal, Dog and implements both. Here Dog is an interface, unlike the Dog class in other independent examples.',
samples.multiple,['اقرأ متطلبات Animal ومتطلبات Dog.','اجمعهما في implements Animal, Dog.','وفر الدالتين public في Puppy.'],['Read Animal and Dog requirements.','Combine them with implements Animal, Dog.','Provide both public methods in Puppy.'],
'الكلاس يرث كلاسًا واحدًا مباشرة، لكنه يستطيع تطبيق عدة واجهات. لا تكتب extends Parent1, Parent2 لكلاس.','A class has one direct superclass but may implement several interfaces. Do not write extends Parent1, Parent2 on a class.');
lesson('interface-extension',6,12,15,'وراثة واجهة من واجهة','Extending an Interface',
'الواجهة الابنة ترث متطلبات الواجهة الأم باستخدام extends.','A child interface inherits parent-interface requirements using extends.',
'Dog extends Animal تضيف sound إلى eat الموروثة. Puppy implements Dog يجب أن توفر الدالتين، حتى مع ذكر Dog فقط بعد implements.','Dog extends Animal adds sound to inherited eat. Puppy implements Dog must provide both methods even though only Dog appears after implements.',
samples.extending,['ابدأ بمتطلبات الواجهة الأم Animal.','أضف دوال Dog المعلنة محليًا.','نفذ المجموعة كاملة في Puppy.'],['Start with parent Animal requirements.','Add Dog’s locally declared methods.','Implement the complete set in Puppy.'],
'كلاس إلى واجهة: implements؛ واجهة إلى واجهة: extends. أسماء Animal وDog وحدها لا تحدد نوع العلاقة.','Class to interface uses implements; interface to interface uses extends. Names such as Animal and Dog do not determine the relationship.');
lesson('multiple-extension',6,16,19,'واجهة ترث عدة واجهات','Extending Multiple Interfaces',
'تستطيع الواجهة أن ترث أكثر من واجهة بفصل الأسماء بفواصل بعد extends.','An interface can extend multiple comma-separated interfaces.',
'Animal تعلن eat وMammals تعلن sound. Dog extends Animal, Mammals تضيف sleep. Puppy implements Dog تنفذ eat وsound وsleep، وتطبع الرسائل الثلاث بالترتيب.','Animal declares eat and Mammals declares sound. Dog extends Animal, Mammals and adds sleep. Puppy implements Dog, provides eat, sound and sleep, and prints the three messages in order.',
samples.extendingMultiple,['اجمع eat من Animal وsound من Mammals.','أضف sleep من Dog.','تحقق من تنفيذ الدوال الثلاث public في Puppy.'],['Collect eat from Animal and sound from Mammals.','Add sleep from Dog.','Verify public implementations of all three in Puppy.'],
'منع تعدد وراثة الكلاسات لا يمنع تعدد وراثة الواجهات. المتطلبات تنتقل عبر السلسلة كلها.','The ban on multiple class inheritance does not ban multiple interface inheritance. Requirements propagate through the whole chain.');
lesson('default-methods',6,20,24,'الدوال الافتراضية في الواجهات','Default Interface Methods',
'دالة واجهة بكلمة default وجسم جاهز يمكن للكلاس استخدامه.','An interface method with default and a body that an implementing class can use.',
'Animal تفرض eat وتوفر sound جاهزة. Dog تنفذ eat فقط وتستخدم sound الموروثة. تساعد default على إضافة سلوك افتراضي دون إلزام كل كلاس قائم بكتابة تنفيذ جديد، ويمكن إعادة تعريفه عند الحاجة.','Animal requires eat and supplies sound. Dog implements only eat and inherits sound. A default method can add behavior without requiring every existing class to write an implementation; it may be overridden when needed.',
samples.defaults,['ميز eat المجردة عن sound ذات الجسم.','نفذ eat في Dog.','استدع sound دون كتابتها مرة أخرى في Dog.'],['Distinguish abstract eat from sound with a body.','Implement eat in Dog.','Call sound without rewriting it in Dog.'],
'الصيغة الصحيحة default void sound() { ... }. مثال ص20 ينقصه قوسا المعاملات؛ default هنا ليست معدّل الوصول الافتراضي.','Use default void sound() { ... }. The page-20 shorthand omits parameter parentheses; default here is not package-default access.');
lesson('contracts-review',6,25,25,'مقارنة العقود وفوائد الواجهات','Contracts, Benefits & Revision',
'تفصل الواجهة عقد السلوك عن تنفيذه لتزيد المرونة وتقلل الارتباط بتنفيذ محدد.','An interface separates a behavioral contract from implementation, increasing flexibility and reducing implementation coupling.',
'تحدد الواجهات ما يجب أن يفعله الكلاس، وتتيح تطبيق عدة عقود واستخدام تنفيذ بديل للاختبار. الكلاس المجرد أساس مشترك له دوال مجردة أو جاهزة؛ الواجهة تعرض العقد وقد توفر default. إخفاء التفاصيل هنا تجريد وليس ضمان حماية أمنية.','Interfaces specify what a class must do, allow multiple contracts and support test substitutes. An abstract class is a shared base with abstract or concrete methods; an interface expresses a contract and may supply default behavior. Hiding details here means abstraction, not a security guarantee.',
'',['الكلاس يرث كلاسًا بـextends.','الكلاس يطبق واجهة بـimplements.','الواجهة ترث واجهة أو عدة واجهات بـextends.'],['A class extends a superclass.','A class implements an interface.','An interface extends one or more interfaces.'],
'الأسماء المتكررة في أمثلة المحاضرة برامج مستقلة؛ لا تجمع جميع تعريفات Animal وDog في ملف واحد كما هي.','Repeated Animal and Dog declarations belong to independent examples; do not paste every example into one file unchanged.',
{readingBlocks:[{type:'table',sourcePages:[25],rows:[['المقارنة','الكلاس المجرد','الواجهة'],['العلاقة من كلاس','extends، أب مباشر واحد','implements، يمكن عدة واجهات'],['إنشاء كائن مباشر','غير مسموح','غير مسموح'],['الدوال في أمثلة المحاضرتين','مجردة وجاهزة','مجردة وdefault جاهزة']],rowsEn:[['Comparison','Abstract class','Interface'],['Relationship from a class','extends; one direct superclass','implements; multiple interfaces allowed'],['Direct instantiation','Not allowed','Not allowed'],['Methods in these lectures','Abstract and concrete','Abstract and default implementations']]}]});

// Two conceptual questions per lesson; every distractor has both languages.
function mc(id,lessonId,prompt,promptEn,choices,correct,explain,explainEn){
 const l=c.lessons.find(x=>x.id==='csc56-'+lessonId);
 const shift=Number(id.slice(1))%choices.length;
 choices=choices.slice(shift).concat(choices.slice(0,shift));correct=(correct-shift+choices.length)%choices.length;
 c.questions.push({id:'csc56-'+id,ch:l.ch,type:'mcq',prompt,promptEn,options:choices.map(x=>x[0]),optionsAr:choices.map(x=>x[0]),optionsEn:choices.map(x=>x[1]),correct,explain,explainEn,source:l.source,sourcePages:l.sourcePages,lessonId:l.id});
}
mc('q01','polymorphism','أي نوع يختار نسخته المترجم بحسب المعاملات؟','Which kind selects a method at compile time using arguments?', [['التحميل الزائد','Overloading'],['إعادة التعريف','Overriding'],['إنشاء كائن داخلي','Inner construction'],['التوريث المتعدد للكلاسات','Multiple class inheritance']],0,'التحميل الزائد يميز توقيعات الدوال عند الترجمة.','Overload selection distinguishes parameter signatures at compile time.');
mc('q02','polymorphism','ما العامل الحاسم في تشغيل دالة كائن معاد تعريفها؟','What determines dispatch of an overridden instance method?', [['نوع الكائن الفعلي','Actual object type'],['اسم ملف البرنامج','Source filename'],['ترتيب التعريف في الملف','Declaration order'],['عدد الكلاسات','Number of classes']],0,'اختيار التنفيذ المعاد تعريفه يتبع الكائن الفعلي وقت التشغيل.','Overridden implementation dispatch follows the actual object at runtime.');
mc('q03','overload','أي زوج يمثل تحميلًا زائدًا صحيحًا؟','Which pair is valid overloading?', [['area(int) وarea(double)','area(int) and area(double)'],['int area(int) وdouble area(int)','int area(int) and double area(int)'],['تعريف void area() مرتين','Declare void area() twice'],['تغيير اسم المعامل فقط','Change only a parameter name']],0,'اختلاف نوع المعامل يميز التوقيع؛ نوع الإرجاع واسم المعامل وحدهما لا يكفيان.','Parameter types distinguish signatures; return type or parameter names alone do not.');
mc('q04','overload','في مثال Shapes، أي شكل يحسبه area(6,2)؟','In Shapes, which area does area(6,2) compute?', [['المستطيل','Rectangle'],['الدائرة','Circle'],['المثلث','Triangle'],['لا تختار دالة','No overload is selected']],0,'القيمتان int فتختار area(int,int) للمستطيل.','Both arguments are int, selecting the rectangle’s area(int,int).');
mc('q05','override','أي تعديل يحول دالة الابن إلى تحميل زائد بدل إعادة نفس الدالة؟','Which change overloads rather than overrides the inherited method?', [['تغيير قائمة المعاملات','Change its parameter list'],['إبقاء التوقيع','Keep its signature'],['كتابة @Override مع توقيع صحيح','Use @Override with a valid signature'],['تغيير الرسالة المطبوعة فقط','Only change its printed message']],0,'إعادة التعريف تتطلب توقيعًا مطابقًا.','Overriding requires a matching signature.');
mc('q06','override','ما فائدة @Override؟','What does @Override help with?', [['كشف توقيع لا يعيد تعريف دالة كما قصدنا','Detect a signature that fails to override as intended'],['إنشاء كائن من الأب','Construct the parent'],['تغيير الدالة إلى static','Make the method static'],['السماح بوراثة كلاسَين','Allow two superclasses']],0,'تطلب من المترجم التحقق من إعادة التعريف المقصودة.','It asks the compiler to verify the intended override.');
mc('q07','inner','كيف تنشئ InnerClass غير static بعد إنشاء outer؟','How do you construct non-static InnerClass after creating outer?', [['outer.new InnerClass()','outer.new InnerClass()'],['new OuterClass.InnerClass() مباشرة','Directly new OuterClass.InnerClass()'],['new InnerClass بدون أقواس','new InnerClass without parentheses'],['لا يمكن إنشاء كائن منها','It cannot have instances']],0,'الداخلي غير الساكن يرتبط بكائن من الخارجي.','A non-static inner instance is associated with an outer instance.');
mc('q08','inner','هل يصل الداخلي غير static إلى private في كائنه الخارجي؟','Can a non-static inner class access private members of its enclosing object?', [['نعم','Yes'],['لا مطلقًا','Never'],['فقط لو كان الداخلي static','Only if the nested class is static'],['فقط إذا صار الخارجي interface','Only if the outer type is an interface']],0,'الداخلي يستطيع الوصول لأعضاء كائنه الخارجي بما فيها الخاصة.','An inner class can access its enclosing object’s members, including private members.');
mc('q09','static-nested','أي إنشاء صحيح للكلاس المتداخل static؟','Which construction is correct for a static nested class?', [['new OuterClass.InnerClass()','new OuterClass.InnerClass()'],['يجب outer.new دائمًا','outer.new is always required'],['new static InnerClass()','new static InnerClass()'],['لا يسمح بإنشاء كائن','No instance can be constructed']],0,'لا يحتاج كائنًا خارجيًا؛ ينشأ باسم النوع المؤهل.','No enclosing instance is required; use the qualified type name.');
mc('q10','static-nested','ماذا تعني static على الكلاس المتداخل؟','What does static on the nested class mean?', [['لا يحتاج كائنًا خارجيًا لإنشائه','Its construction needs no enclosing object'],['كل حقوله تصبح static','All its fields become static'],['يمكنه استعمال x غير static مباشرة بلا كائن','It can directly use non-static x without an object'],['يصبح abstract تلقائيًا','It automatically becomes abstract']],0,'static تخص ارتباط الكلاس المتداخل، ولا تحول كل حقوله إلى static.','static changes the enclosing-instance association, not the static status of every field.');
mc('q11','abstract-class','أي سطر غير مسموح إذا كان Animal مجردًا؟','Which line is invalid when Animal is abstract?', [['new Animal()','new Animal()'],['class Dog extends Animal','class Dog extends Animal'],['تعريف دالة جاهزة داخله','A concrete method inside it'],['تعريف حقول داخله','Fields inside it']],0,'الكلاس المجرد لا ينشأ منه كائن مباشرة.','An abstract class cannot be instantiated directly.');
mc('q12','abstract-class','هل يمكن لكلاس abstract أن يحتوي دوال جاهزة؟','Can an abstract class contain implemented methods?', [['نعم','Yes'],['لا','No'],['فقط بلا أبناء','Only without subclasses'],['فقط عند تسميته interface','Only when named interface']],0,'Animal في المثال تجمع eat المجردة وsleep الجاهزة.','Animal combines abstract eat and concrete sleep.');
mc('q13','abstract-method','ما الصيغة الصحيحة لدالة مجردة؟','Which is a valid abstract method declaration?', [['abstract void eat();','abstract void eat();'],['abstract void eat() {}','abstract void eat() {}'],['void abstract eat {}','void abstract eat {}'],['abstract eat(); بلا نوع إرجاع','abstract eat(); with no return type']],0,'الدالة المجردة بلا جسم وتنتهي بفاصلة منقوطة.','An abstract method has no body and ends with a semicolon.');
mc('q14','abstract-method','Dog غير مجردة ترث eat المجردة دون تنفيذ موروث؛ ماذا يلزم؟','Concrete Dog inherits unimplemented abstract eat; what is required?', [['توفير تنفيذ eat','Provide an eat implementation'],['حذف extends فقط مع إبقاء الوراثة','Remove extends but keep inheritance'],['تغيير اسم eat لتجنبها','Rename eat to avoid it'],['لا شيء','Nothing']],0,'يجب إكمال الدوال المجردة أو جعل الكلاس نفسه مجردًا.','Remaining abstract methods must be implemented, or the class must itself be abstract.');
mc('q15','interface','أي كلمة تربط كلاسًا بواجهة؟','Which keyword connects a class to an interface?', [['implements','implements'],['extends فقط لكل الحالات','extends in every case'],['interface بدل class','interface instead of class'],['default','default']],0,'الكلاس يطبق الواجهة باستخدام implements.','A class implements an interface using implements.');
mc('q16','interface','كيف تنفذ void eat(); المعلنة في الواجهة؟','How should a class implement interface declaration void eat();?', [['public void eat() مع جسم','public void eat() with a body'],['private void eat()','private void eat()'],['void eat(); بلا جسم في كلاس عادي','void eat(); without a body in a concrete class'],['حذف الدالة المطلوبة','Omit the required method']],0,'هذه الدالة في الواجهة public ضمنيًا فلا نقلل صلاحية تنفيذها.','This interface method is implicitly public, so the implementation cannot reduce visibility.');
mc('q17','multiple-interfaces','كيف يطبق Puppy واجهتي Animal وDog؟','How does Puppy implement Animal and Dog interfaces?', [['class Puppy implements Animal, Dog','class Puppy implements Animal, Dog'],['class Puppy extends Animal, Dog','class Puppy extends Animal, Dog'],['interface Puppy implements Animal, Dog','interface Puppy implements Animal, Dog'],['class Puppy default Animal, Dog','class Puppy default Animal, Dog']],0,'implements تقبل عدة واجهات بفواصل.','implements accepts comma-separated interfaces.');
mc('q18','multiple-interfaces','Animal تطلب eat وDog تطلب sound؛ كم دالة يجب توفيرها هنا؟','Animal requires eat and Dog requires sound; how many implementations are needed here?', [['اثنتان','Two'],['واحدة','One'],['ثلاث','Three'],['صفر','Zero']],0,'Puppy تلتزم بمتطلبات الواجهتين.','Puppy must satisfy both interface contracts.');
mc('q19','interface-extension','Dog extends Animal، وPuppy implements Dog؛ ما المطلوب؟','Dog extends Animal and Puppy implements Dog; what is required?', [['دوال Dog المعلنة والموروثة','Dog’s declared and inherited methods'],['دوال Dog المعلنة فقط','Only Dog’s declared methods'],['دوال Animal فقط','Only Animal’s methods'],['لا توجد متطلبات','No requirements']],0,'متطلبات الواجهة الأم تنتقل إلى الابنة ثم إلى الكلاس المنفذ.','Parent-interface requirements propagate to the child and implementing class.');
mc('q20','interface-extension','ما الصيغة الصحيحة لوراثة واجهة من واجهة؟','Which syntax extends one interface with another?', [['interface Dog extends Animal','interface Dog extends Animal'],['interface Dog implements Animal','interface Dog implements Animal'],['class Dog interface Animal','class Dog interface Animal'],['interface Dog inherits Animal','interface Dog inherits Animal']],0,'الواجهة ترث واجهة بكلمة extends.','An interface extends another interface using extends.');
mc('q21','multiple-extension','Dog ترث Animal وMammals؛ أي تعريف صحيح؟','Dog inherits Animal and Mammals interfaces; which declaration is valid?', [['interface Dog extends Animal, Mammals','interface Dog extends Animal, Mammals'],['interface Dog implements Animal, Mammals','interface Dog implements Animal, Mammals'],['class Dog extends Animal, Mammals','class Dog extends Animal, Mammals'],['interface Dog extends class Animal','interface Dog extends class Animal']],0,'يسمح بتعدد وراثة الواجهات، لا تعدد الآباء المباشرين للكلاس.','Multiple interface inheritance is permitted, unlike multiple direct class superclasses.');
mc('q22','multiple-extension','إذا أضافت Dog دالة sleep إلى eat وsound الموروثتين، فكم دالة يحتاجها Puppy هنا؟','If Dog adds sleep to inherited eat and sound, how many methods does Puppy need here?', [['ثلاث','Three'],['واحدة','One'],['اثنتان','Two'],['أربع','Four']],0,'المتطلبات هي eat وsound وsleep.','The required methods are eat, sound and sleep.');
mc('q23','default-methods','لماذا تعمل dog1.sound() مع عدم كتابتها داخل Dog في المثال؟','Why does dog1.sound() work without a sound method declared in Dog in this example?', [['لأن الواجهة توفر تنفيذ default','The interface supplies a default implementation'],['لأن كل دالة تنشأ تلقائيًا','All methods are automatically created'],['لأن sound حقل','sound is a field'],['لأن implements تلغي الدوال','implements removes methods']],0,'Dog تستخدم التنفيذ الافتراضي الموروث.','Dog uses the inherited default implementation.');
mc('q24','default-methods','أي دالة تحتاج تنفيذًا في Dog بمثال Animal الأخير؟','Which method must Dog implement in the final Animal example?', [['eat المجردة','Abstract eat'],['sound الافتراضية فقط','Only default sound'],['كلتاهما إلزاميًا','Both must always be redeclared'],['لا واحدة','Neither']],0,'eat بلا جسم؛ sound توفر جسمًا جاهزًا في الواجهة.','eat has no body; sound already has an interface implementation.');
mc('q25','contracts-review','أي فائدة للواجهات تذكرها المحاضرة؟','Which interface benefit is listed in the lecture?', [['تقليل الارتباط بتطبيق محدد وتسهيل الاختبار','Reduce implementation coupling and support testing'],['إلغاء الحاجة لتنفيذ أي دالة','Remove every implementation requirement'],['ضمان الحماية الأمنية تلقائيًا','Automatically guarantee security'],['السماح لكلاس بوراثة كلاسَين مباشرة','Allow a class two direct superclasses']],0,'عقد الواجهة يتيح تغيير التنفيذ واستخدام بديل للاختبار.','The interface contract allows implementation replacement and test substitutes.');
mc('q26','contracts-review','أي عبارة تقارن الكلاس المجرد والواجهة بدقة في أمثلتنا؟','Which comparison fits the lecture examples?', [['كلاهما لا ينشأ مباشرة ويمكن أن يوفرا سلوكًا جاهزًا','Neither is directly instantiated and both can supply implemented behavior'],['الواجهة لا تحتوي أي جسم دالة مطلقًا','Interfaces can never contain method bodies'],['يمكن إنشاء كائن abstract مباشرة','Abstract classes can be instantiated directly'],['الكلاس يرث عدة abstract classes مباشرة','A class directly extends multiple abstract classes']],0,'الكلاس المجرد قد يوفر sleep، والواجهة قد توفر sound بكلمة default.','An abstract class can provide sleep and an interface can provide default sound.');

function output(id,topic,code,answer,why,whyEn){const l=c.lessons.find(x=>x.id==='csc56-'+topic);c.questions.push({id:'csc56-'+id,ch:l.ch,type:'output',prompt:'اكتب الناتج، أو ERROR إذا كان الكود لا يترجم. ضع المقطع داخل main عند الحاجة.',promptEn:'Write the output, or ERROR for a compilation failure. Place the fragment inside main where needed.',code,answer,explain:why,explainEn:whyEn,source:l.source,sourcePages:l.sourcePages,lessonId:l.id});}
output('o01','overload','class Shapes {\n    int area(int a, int b) { return a * b; }\n    double area(double a, double b) { return 0.5 * a * b; }\n}\n// Inside main:\nShapes s = new Shapes();\nSystem.out.println(s.area(6, 2));\nSystem.out.println(s.area(6.0, 2.0));','12\n6.0','القيم الصحيحة تختار المستطيل؛ double تختار المثلث.','Integer arguments select the rectangle overload; double arguments select the triangle overload.');
output('o02','override',samples.override,'Car is running safely.','الكائن الفعلي Car1 لذلك تنفذ run الخاصة به رغم نوع المرجع Vehicle.','The actual object is Car1, so its run executes despite the Vehicle reference type.');
output('o03','inner',samples.inner,'18','الداخلي يجمع x=10 وy=8.','The inner method adds x=10 and y=8.');
output('o04','static-nested',samples.nested,'8','ينشأ المتداخل دون كائن خارجي وتطبع قيمة y.','The nested object is created without an enclosing object and prints y.');
output('o05','abstract-method',samples.abstract,'This Dog Eats.\nZzz','eat من Dog وsleep موروثة من Animal.','eat comes from Dog and sleep is inherited from Animal.');
output('o06','interface','interface Animal { void eat(); }\nclass Dog implements Animal {\n    void eat() { System.out.println("Food"); }\n}','ERROR','eat في الواجهة public ضمنيًا؛ تنفيذها دون public يقلل الوصول فيرفضه المترجم.','Interface eat is implicitly public; the implementation reduces access by omitting public and fails to compile.');
output('o07','multiple-extension',samples.extendingMultiple,'This puppy eats kibble.\nThis puppy grunts.\nThis puppy zzz.','ينفذ Puppy المتطلبات الثلاث بالترتيب المستدعى.','Puppy executes the three required methods in call order.');
output('o08','default-methods',samples.defaults,'This animal eats.\nThis animal makes noise.','eat من Dog وsound الافتراضية من Animal.','eat is implemented by Dog and default sound is inherited from Animal.');
function writing(id,topic,title,titleEn,prompt,promptEn,solution,checks,checksEn){const l=c.lessons.find(x=>x.id==='csc56-'+topic);c.writing.push({id:'csc56-'+id,ch:l.ch,type:'code',title,titleEn,prompt,promptEn,starter:'',solution,checks,checksEn,hint:'راجع المثال والتوقيعات ثم قارن الحل؛ الفحص بأنماط نصية ولا يشغّل Java.',hintEn:'Review the example and signatures, then compare your solution; pattern checks do not execute Java.',source:l.source,sourcePages:l.sourcePages,lessonId:l.id});}
writing('w01','overload','أربع نسخ لحساب المساحة','Four area overloads','اكتب Shapes بأربع area: دون معاملات، وint واحد، وdouble اثنين، وint اثنين. أنشئ الكائن واستدع النسخ الأربع كما في المثال.','Write Shapes with area overloads for no parameters, one int, two doubles and two ints. Construct the object and call all four as in the example.',samples.overload,[['نسخة دون معاملات','void\\s+area\\s*\\(\\s*\\)'],['نسخة int واحدة','void\\s+area\\s*\\(\\s*int\\s+\\w+\\s*\\)'],['نسخة double اثنين','void\\s+area\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)'],['نسخة int اثنين','void\\s+area\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)'],['إنشاء الشكل واستدعاء الدائرة','new\\s+Shapes\\s*\\([\\s\\S]*\\.area\\s*\\(\\s*5\\s*\\)']],['No-argument overload','One-int overload','Two-double overload','Two-int overload','Construct Shapes and call the circle overload']);
writing('w02','override','حركة السيارة متعددة الأشكال','Polymorphic car dispatch','اكتب Vehicle وCar1 ترثها وتعيد تعريف run. في main اجعل Vehicle v تشير إلى new Car1 ثم استدع run.','Write Vehicle and subclass Car1 overriding run. In main let Vehicle v refer to new Car1, then call run.',samples.override,[['وراثة السيارة','class\\s+Car1\\s+extends\\s+Vehicle'],['تعريف run في الأب والابن','void\\s+run\\s*\\([\\s\\S]*void\\s+run\\s*\\('],['مرجع الأب وكائن الابن','Vehicle\\s+v\\s*=\\s*new\\s+Car1\\s*\\('],['استدعاء الدالة','v\\.run\\s*\\(']],['Car1 extends Vehicle','Declare both run methods','Parent reference to child object','Call run']);
writing('w03','inner','إنشاء كائن داخلي وجمع القيم','Construct an inner object and add fields','اكتب OuterClass فيها x=10 وInnerClass غير static فيها y=8 ودالة total. أنشئ outer وinner ثم اطبع total كما في المثال.','Write OuterClass with x=10 and non-static InnerClass with y=8 and total. Construct outer and inner, then print total as in the example.',samples.inner,[['الكلاسان','class\\s+OuterClass[\\s\\S]*class\\s+InnerClass'],['الكائن الخارجي','OuterClass\\s+outer\\s*=\\s*new\\s+OuterClass'],['إنشاء الداخلي المرتبط','outer\\.new\\s+InnerClass\\s*\\('],['الجمع والطباعة','return\\s+x\\s*\\+\\s*y[\\s\\S]*System\\.out\\.println\\s*\\(\\s*inner\\.total\\s*\\(']],['Declare outer and inner classes','Construct the outer object','Construct its inner object','Add and print through total']);
writing('w04','abstract-method','حيوان مجرد وكلب منفذ','Abstract Animal and concrete Dog','اكتب Animal مجردة فيها eat مجردة وsleep تطبع Zzz. Dog ترثها وتنفذ eat. أنشئ Dog واستدع الدالتين.','Write abstract Animal with abstract eat and concrete sleep printing Zzz. Dog extends it and implements eat. Construct Dog and call both.',samples.abstract,[['كلاس مجرد','abstract\\s+class\\s+Animal'],['دالة مجردة','abstract\\s+void\\s+eat\\s*\\(\\s*\\)\\s*;'],['وراثة وتنفيذ','class\\s+Dog\\s+extends\\s+Animal[\\s\\S]*void\\s+eat\\s*\\(\\s*\\)\\s*\\{'],['استدعاء الدالتين','dog1\\.eat\\s*\\([\\s\\S]*dog1\\.sleep\\s*\\(']],['Abstract class','Bodyless abstract method','Subclass implementation','Call both methods']);
writing('w05','multiple-extension','واجهة تجمع ثلاثة التزامات','An interface combining three requirements','اكتب Animal وMammals ثم Dog ترثهما وتضيف sleep. Puppy تطبق Dog وتنفذ الدوال الثلاث public. أضف main يستدعيها.','Write Animal and Mammals, then Dog extending both and adding sleep. Puppy implements Dog with all three public methods. Add main calling them.',samples.extendingMultiple,[['الواجهات الأم','interface\\s+Animal[\\s\\S]*interface\\s+Mammals'],['الوراثة المتعددة للواجهات','interface\\s+Dog\\s+extends\\s+Animal\\s*,\\s*Mammals'],['التطبيق','class\\s+Puppy\\s+implements\\s+Dog'],['تنفيذ الأكل والصوت والنوم','public\\s+void\\s+eat[\\s\\S]*public\\s+void\\s+sound[\\s\\S]*public\\s+void\\s+sleep'],['استدعاء الدوال','puppy1\\.eat\\s*\\([\\s\\S]*puppy1\\.sound\\s*\\([\\s\\S]*puppy1\\.sleep\\s*\\(']],['Parent interfaces','Multiple interface extension','Implementation','Three public methods','Call all methods']);
writing('w06','default-methods','استعمال دالة الواجهة الجاهزة','Use a default interface method','اكتب Animal فيها eat مجردة وsound افتراضية تطبع رسالتها. Dog تنفذ eat فقط. أنشئ dog1 واستدع الدالتين.','Write Animal with abstract eat and default sound printing its message. Dog implements only eat. Construct dog1 and call both methods.',samples.defaults,[['واجهة وعقد eat','interface\\s+Animal[\\s\\S]*void\\s+eat\\s*\\(\\s*\\)\\s*;'],['دالة افتراضية ذات جسم','default\\s+void\\s+sound\\s*\\(\\s*\\)\\s*\\{'],['الكلاس وتنفيذ eat','class\\s+Dog\\s+implements\\s+Animal[\\s\\S]*public\\s+void\\s+eat'],['استدعاء التنفيذين','dog1\\.eat\\s*\\([\\s\\S]*dog1\\.sound\\s*\\(']],['Interface and abstract eat','Default method with body','Class and public eat','Call both implementations']);
})();
