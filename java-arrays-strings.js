/* Supplied Lectures 7–8. Added before course registration. */
(()=>{
'use strict';
const course=window.COURSE;
course.chapters.push(
 {id:7,title:'المصفوفات والحلقات',en:'Arrays and Matrix Processing',desc:'إنشاء المصفوفات وتعديلها وحساب المتوسط ومعالجة الصفوف والأعمدة.',descEn:'Create and update arrays, calculate averages, and process rows and columns.',minutes:45},
 {id:8,title:'النصوص والاستثناءات',en:'Strings and Exceptions',desc:'دوال النصوص وتتبع معالجة الاستثناءات وكتابة الحلول.',descEn:'String methods, exception flow, and practical solutions.',minutes:45}
);
const paragraph=(text,en)=>({type:'paragraph',text,en});
function lesson(id,ch,from,to,title,en,definitionAr,definitionEn,ar,english,code,walk,walkEn,write,writeEn,tip,tipEn){
 const source={documentId:'java-lecture-'+ch,href:'docs/csc2302/lecture-0'+ch+'.pdf',from,to};
 course.lessons.push({id:'java78-'+id,ch,title,en,definitionAr,definitionEn,body:ar,bodyEn:english,code,source,
  sourcePages:Array.from({length:to-from+1},(_,i)=>from+i),readingBlocks:[],steps:[],stepsEn:[],
  teachingBlocks:[paragraph(ar,english),{type:'code',text:code},paragraph(walk,walkEn),paragraph(write,writeEn),paragraph(tip,tipEn)]});
}
lesson('array-create',7,2,7,'إنشاء المصفوفة وتهيئتها','Declare and Initialize Arrays',
 'المصفوفة كائن يجمع عددًا ثابتًا من العناصر من نوع واحد، ولكل عنصر موقع.','An array is an object holding a fixed number of elements of one type, each at an index.',
 'تخيّل خمسة صناديق للأعمار. int[] تحدد نوع العناصر، وage اسم المرجع. المصفوفة تسهّل جمع بيانات مترابطة مثل درجات الطلاب أو درجات الحرارة، ويمكن أن تكون String[] أو double[] أيضًا.','Think of five numbered boxes for ages. int[] sets the element type and age names the reference. Arrays group related data such as marks or temperatures, and can also use String[] or double[].',
 `int[] age = {12, 4, 5, 2, 5};
int[] empty = new int[5];
empty[0] = 12;
System.out.println(age[0]);
System.out.println(empty[1]);`,
 'القيم داخل {} تحدد عناصر age وعددها خمسة. new int[5] تحجز خمس خانات أصفارًا، ثم نغير الأولى. الناتج 12 ثم 0. التصريح int[] age; وحده يعلن مرجعًا ولا ينشئ مصفوفة.','The initializer lists five values for age. new int[5] allocates five zero-valued elements, then we update the first. Output is 12 then 0. int[] age; alone declares a reference without creating an array.',
 'إذا عرفت القيم، اكتبها في {} عند التصريح. إذا عرفت العدد فقط، استخدم new ثم عبئ المواقع. حجم المصفوفة ثابت بعد الإنشاء، حتى مع أن الحجز يحدث وقت التشغيل.','Use a brace initializer when values are known. Otherwise allocate with new and fill positions later. Once created, an array has a fixed length, even though allocation happens at runtime.',
 'توضيح ص٧: الطريقتان تنشئان مصفوفتين بالطول نفسه، لكن new int[5] تبدأ بأصفار، وليست بقيم المثال قبل تعبئتها.','Page 7 clarification: both forms create length-five arrays, but new int[5] starts with zeros, not the example values, until filled.');
lesson('array-index',7,8,12,'قراءة العناصر وتعديلها وحدودها','Read and Update Array Elements',
 'الفهرس يبدأ من صفر وينتهي عند length-1، وlength عدد العناصر.','Indexes run from zero to length-1, and length is the element count.',
 'العنصر الثالث موقعه 2. age[index] تقرأ قيمة، وكتابتها يسار = تعدلها. length خاصية للمصفوفة وتكتب دون أقواس.','The third element is at index 2. age[index] reads a value, or updates it when written left of =. Array length is a field without parentheses.',
 `int[] age = {12, 4, 5, 2, 5};
System.out.println(age[2]);
age[0] = 15;
System.out.println(age[0]);
System.out.println(age[age.length - 1]);
System.out.println(age.length);`,
 'الناتج 5 ثم 15 ثم 5 ثم 5. آخر عنصر عند 5-1 أي الموقع 4. تعديل قيمة لا يزيد عدد الخانات.','Output is 5, 15, 5, then 5. The last element is at 5-1, index 4. Updating a value does not add a slot.',
 'لأول وثالث وآخر عنصر، اكتب [0] و[2] و[length-1]. افحص أن الموقع غير سالب وأصغر من الطول.','For first, third and last, use [0], [2] and [length-1]. Check that an index is nonnegative and less than the length.',
 'age[5] لمصفوفة طولها 5 يسبب ArrayIndexOutOfBoundsException وقت التشغيل. آخر موقع صحيح 4.','age[5] on a length-five array throws ArrayIndexOutOfBoundsException at runtime. The last valid index is 4.');
lesson('array-for',7,13,15,'المرور على المواقع بحلقة for','Indexed for Loop',
 'حلقة for ذات الفهرس تزور مواقع المصفوفة وتتيح قراءة العناصر وتعديلها.','An indexed for loop visits array positions and can read or update elements.',
 'في رأس الحلقة، int i = 0 البداية، وi < age.length شرط يفحص قبل كل دورة، وi++ تزيد الموقع بعد انتهاء الجسم. الأقواس {} تحيط بما يتكرر.','In the loop header, int i = 0 initializes the index, i < age.length is checked before each iteration, and i++ increments it afterward. Braces enclose repeated work.',
 `int[] age = {12, 4, 5, 2, 5};
for (int i = 0; i < age.length; i++) {
    System.out.println(age[i]);
}`,
 'i تأخذ 0 ثم 1 ثم 2 ثم 3 ثم 4، فتطبع 12 و4 و5 و2 و5 في أسطر منفصلة. عند i=5 يفشل الشرط وتنتهي الحلقة.','i takes 0, 1, 2, 3 and 4, printing 12, 4, 5, 2 and 5 on separate lines. At i=5 the condition fails.',
 'لتعديل كل عمر، ضع age[i] += 1 داخل الجسم. += تضيف إلى القيمة القديمة وتحفظ الناتج في الموقع نفسه.','To increase every age, put age[i] += 1 in the body. += adds to the old value and stores the result at that index.',
 'استخدام <= سيصل إلى فهرس يساوي الطول، وهو خارج الحدود.','Using <= eventually reaches an index equal to the length, outside the array.');
lesson('array-each',7,16,18,'قراءة القيم بحلقة for-each','Enhanced for-each Loop',
 'for-each تمرر قيمة كل عنصر إلى متغير محلي دون فهرس صريح.','An enhanced for loop places each element value in a local variable without an explicit index.',
 'في for (int value : age)، اقرأ : بمعنى «من داخل». value تحمل قيمة العنصر في كل دورة، ولا تحمل موقعه.','Read the colon in for (int value : age) as “in.” value receives each element value, not its index.',
 `int[] age = {12, 4, 5, 2, 5};
for (int value : age) {
    System.out.println(value);
}
for (int value : age) {
    value = 99;
}
System.out.println(age[0]);`,
 'الحلقة الأولى تطبع القيم الخمس. الثانية تغير المتغير المحلي فقط، لذلك الطباعة الأخيرة تعطي 12.','The first loop prints the five values. The second only reassigns its local variable, so the final print is 12.',
 'اختر for-each عندما تحتاج القراءة فقط. لتعديل العناصر المخزنة من نوع int أو معرفة مواقعها، اختر for ذات الفهرس.','Choose for-each when you only need values. To replace stored int elements or track their positions, use an indexed for loop.',
 'تغيير value هنا لا يغير العنصر الأصلي في مصفوفة int.','Reassigning value here does not change the original int array element.');
lesson('array-average',7,19,20,'الجمع والمتوسط مع حفظ الكسور','Sum and Average',
 'المتوسط مجموع العناصر مقسومًا على عددها، مع قسمة عشرية لحفظ الكسر.','The average is the element sum divided by its count, with floating-point division to retain fractions.',
 'اجمع الأعمار في متغير يبدأ من صفر. تحويل sum إلى double قبل القسمة يجعل الناتج عشريًا.','Accumulate ages in a variable starting at zero. Converting sum to double before dividing preserves a fractional result.',
 `int[] age = {12, 4, 5, 2, 5};
int sum = 0;
for (int value : age) {
    sum += value;
}
double average = (double) sum / age.length;
System.out.println(sum);
System.out.println(average);`,
 'sum تتحرك من 0 إلى 12 ثم 16 ثم 21 ثم 23 ثم 28. الطباعة تعطي 28 ثم 5.6. دون التحويل، 28/5 الصحيحة تعطي 5 قبل التخزين.','sum moves from 0 to 12, 16, 21, 23, then 28. Output is 28 and 5.6. Without the cast, integer 28/5 produces 5 before storage.',
 'اكتب المجموع أولًا ثم القسمة بعد الحلقة. عند تعميم الحل، تحقق أن الطول أكبر من صفر قبل حساب المتوسط.','Accumulate first and divide after the loop. For a general solution, check that the array is nonempty before averaging.',
 'السلايد يستخدم مجموعًا عشريًا من البداية، وهذا أيضًا يعطي 5.6. هنا التحويل الصريح يوضح سبب القسمة العشرية.','The slide starts with a floating-point sum, which also gives 5.6. The explicit cast here makes the reason visible.');
lesson('array-2d',7,21,23,'المصفوفة الثنائية والصف والعمود','Two-dimensional Arrays',
 'المصفوفة الثنائية مصفوفة عناصرها مصفوفات، والعنصر يحدد بصف ثم عمود.','A two-dimensional array is an array of arrays, indexed by row then column.',
 'في int[][] كل [] مستوى. الأقواس الداخلية تصف الصفوف، وnumbers[1][2] تعني الصف الثاني والعمود الثالث.','Each [] in int[][] adds a level. Inner braces define rows, and numbers[1][2] means the second row and third column.',
 `int[][] numbers = {{1, 4, 2}, {3, 6, 8}};
System.out.println(numbers[0][1]);
System.out.println(numbers[1][2]);
numbers[0][1] = 9;
System.out.println(numbers.length);
System.out.println(numbers[0].length);`,
 'الناتج 4 ثم 8 ثم 2 ثم 3. numbers.length عدد الصفوف وnumbers[0].length عدد عناصر الصف الأول. التعديل يضع 9 مكان 4 فقط.','Output is 4, 8, 2, then 3. numbers.length counts rows and numbers[0].length counts the first row’s elements. The assignment replaces only 4 with 9.',
 'للحجز بالحجم اكتب new int[rows][columns]. وللعنصر اختر الصف أولًا ثم الموقع داخله. قد تختلف أطوال الصفوف في جافا.','Allocate dimensions with new int[rows][columns]. Select a row first, then an element within it. Java rows can have different lengths.',
 'في مصفوفة 2×3، [2][0] غير صالح لأن الصفوف المتاحة 0 و1 فقط.','In a 2×3 array, [2][0] is invalid because only rows 0 and 1 exist.');
lesson('array-matrix-add',7,24,25,'الحلقات المتداخلة وجمع المصفوفتين','Nested Loops and Matrix Addition',
 'نجمع مصفوفتين متوافقتين بجمع كل عنصر مع نظيره في الصف والعمود نفسيهما.','Add compatible matrices by adding elements at matching row and column positions.',
 'i تختار الصف وj تزور أعمدته. بعد إكمال الصف، الحلقة الخارجية تنتقل للصف التالي وتبدأ الداخلية من جديد.','i selects a row and j visits its columns. Once a row finishes, the outer loop advances and the inner loop starts again.',
 `int[][] a = {{2, 3, 4}, {5, 2, 3}};
int[][] b = {{-4, 5, 3}, {5, 6, 3}};
int[][] sum = new int[2][3];
for (int i = 0; i < a.length; i++) {
    for (int j = 0; j < a[i].length; j++) {
        sum[i][j] = a[i][j] + b[i][j];
        System.out.print(sum[i][j] + " ");
    }
    System.out.println();
}`,
 'الصف الأول -2 8 7 لأن 2+(-4)=-2، ثم 3+5=8 و4+3=7. الثاني 10 8 6. print تبقى في السطر وprintln الفارغة تبدأ سطرًا جديدًا.','The first row is -2 8 7 from 2+(-4), 3+5 and 4+3. The second is 10 8 6. print stays on the line; empty println starts a new one.',
 'عرّف المدخلات والنتيجة، ثم حلقة صفوف داخلها حلقة أعمدة. استخدم a[i].length للصف الحالي وتأكد من توافق أطوال الصفوف المتناظرة.','Declare input and result arrays, then nest a column loop inside a row loop. Use a[i].length for the current row and ensure corresponding rows match in length.',
 'عدّل j في الحلقة الداخلية وi في الخارجية. نسيان التمييز قد يسبب خروجًا عن الحدود أو حلقة غير منتهية.','Increment j in the inner loop and i in the outer one. Mixing them can cause invalid indexes or a nonterminating loop.');
lesson('array-multiply',7,26,26,'توضيح تمرين ضرب المصفوفات','Matrix Multiplication Exercise',
 'الضرب المصفوفي المعتاد يحتاج أعمدة الأولى مساوية لصفوف الثانية. ضرب العناصر المتناظرة عملية مختلفة.','Ordinary matrix multiplication requires the first column count to equal the second row count. Elementwise multiplication is a different operation.',
 'تمرين ص٢٦ يعطي مصفوفتين 2×3، لذلك الضرب المعتاد غير معرف لأن 3 لا تساوي 2. إذا كان المقصود ضرب النظائر، يجب التصريح بهذا الافتراض.','Page 26 gives two 2×3 matrices. Ordinary multiplication is undefined because 3 does not equal 2. If corresponding elements are intended, state that assumption.',
 `int[][] a = {{2, 3, 4}, {5, 2, 3}};
int[][] b = {{-4, 5, 3}, {5, 6, 3}};
int[][] product = new int[2][3];
for (int i = 0; i < a.length; i++) {
    for (int j = 0; j < a[i].length; j++) {
        product[i][j] = a[i][j] * b[i][j];
        System.out.print(product[i][j] + " ");
    }
    System.out.println();
}`,
 'هذا ضرب النظائر فقط، ونتيجته -8 15 12 ثم 25 12 9. استبدلنا + بـ* فأصبح كل زوج في الموقع نفسه يُضرب معًا.','This is elementwise multiplication only, giving -8 15 12, then 25 12 9. Replacing + with * multiplies entries at matching positions.',
 'ابدأ أي سؤال بتحديد الأبعاد والعملية. الضرب المعتاد، عند توافق الأبعاد، يجمع نواتج ضرب صف في عمود ويحتاج فهرسًا ثالثًا.','Start by checking dimensions and the operation. With compatible dimensions, ordinary multiplication sums products across a row and column and needs a third index.',
 'الملف لم يحدد ضرب النظائر صراحة. هذا المثال يوضح تفسيرًا محتملًا، ويستحسن سؤال المدرس عن المقصود في التمرين.','The file does not explicitly specify elementwise multiplication. This example illustrates a possible interpretation; ask the instructor which operation was intended.');
lesson('string-create',8,2,4,'إنشاء كائن String','Create String Objects',
 'String نوع يمثل سلسلة محارف، وينشأ بنص حرفي أو باستعمال new.','String represents a character sequence and can be created with a literal or new.',
 'علامتا الاقتباس المزدوجتان تحصران المحتوى، بينما اسم المتغير يشير إلى النص. String كائن وتبدأ S فيه بحرف كبير.','Double quotes enclose the content, while the variable refers to it. String is an object type with a capital S.',
 `String name1 = "Fahad";
String name2 = new String("Fahad");
System.out.println(name1);
System.out.println(name2);`,
 'الصيغتان تطبعان Fahad، والثانية تستدعي باني String صراحة. تساوي الطباعة يعني تساوي المحتوى الظاهر، وسنتعلم مقارنة المحتوى بـequals.','Both print Fahad; the second explicitly calls the String constructor. Identical printed text shows equal visible content, which we compare using equals.',
 'اكتب String ثم اسمًا و= ونصًا بين اقتباسين. هذه صيغة مباشرة عندما تكون القيمة معروفة.','Write String, a variable name, =, and a quoted literal. This is the direct form when the text is known.',
 'name1 اسم تختاره أنت، وnew كلمة إنشاء. لا نقرأ حرف String بصيغة name1[0]، بل نستعمل charAt.','name1 is your chosen variable name and new requests creation. Read String characters with charAt, not name1[0].');
lesson('string-length-concat',8,5,5,'الطول ودمج النصوص','String Length and Concatenation',
 'length() تعطي طول النص، و+ أو concat() تدمج المحتوى.','length() reports string length; + or concat() joins text.',
 'الفراغ جزء من النص ويُحسب في طوله. concat لا تضيف فراغًا تلقائيًا، لذلك نضع " " بين الاسمين.','A space is part of the string and counts in its length. concat adds no separator automatically, so include " " between names.',
 `String first = "Fahad";
String last = "Ahmed";
String full = first.concat(" ").concat(last);
System.out.println(first.length());
System.out.println(full);
System.out.println(full.length());
System.out.println(first.concat(last));`,
 'الناتج 5 ثم Fahad Ahmed ثم 11 ثم FahadAhmed. concat الثانية تعمل على ناتج الأولى. ويمكن كتابة first + " " + last لإنتاج الاسم نفسه.','Output is 5, Fahad Ahmed, 11, then FahadAhmed. The second concat acts on the first result. first + " " + last produces the same full name.',
 'ابنِ الناتج واحفظه إذا ستحتاجه لاحقًا. للنص length() بأقواس، وللمصفوفة length دونها.','Build and store a result if you need it later. Strings use length() with parentheses, while arrays use length without them.',
 'في هذه الأمثلة كل حرف وفراغ وحدة طول. تقنيًا length() تحسب وحدات UTF-16 وقد يمثل بعض الرموز بوحدتين.','Each letter and space here uses one length unit. Technically length() counts UTF-16 code units; some symbols require two.');
lesson('string-search',8,6,6,'قراءة حرف والبحث','charAt and indexOf',
 'charAt ترجع محرفًا في موقع، وindexOf تعيد موقع أول تطابق أو -1 إذا غاب.','charAt returns a character at an index; indexOf returns the first match position or -1 if absent.',
 'رقّم Fahad Ahmed من صفر واحسب الفراغ في الموقع 5. إذن A عند 6 وme تبدأ من 8.','Number Fahad Ahmed from zero, including the space at index 5. A is at 6 and me begins at 8.',
 `String name = "Fahad Ahmed";
System.out.println(name.charAt(6));
System.out.println(name.indexOf("me"));
System.out.println(name.indexOf("Z"));`,
 'الناتج A ثم 8 ثم -1. charAt تعطي char وindexOf تعطي int. عدم العثور على النص يعطي قيمة خاصة بدل رمي استثناء.','Output is A, 8, then -1. charAt returns char and indexOf returns int. A failed search returns a special value instead of throwing.',
 'لآخر حرف اكتب charAt(name.length()-1). افحص نتيجة indexOf قبل تمريرها إلى charAt، لأن -1 موقع غير صالح.','For the last character use charAt(name.length()-1). Check indexOf before passing its result to charAt, since -1 is invalid.',
 'charAt(name.length()) خارج الحدود. اقتباس مفرد للحرف مثل \'o\' ومزدوج للنص مثل "me".','charAt(name.length()) is out of bounds. Single quotes denote a character such as \'o\', and double quotes a string such as "me".');
lesson('string-compare-case',8,7,9,'المقارنة وحالة الأحرف','equals and Letter Case',
 'equals تقارن محتوى النصين، وتحويل الحالة يعيد نصًا بالحروف المطلوبة.','equals compares string content, and case conversion returns text in the requested case.',
 'Fahad تساوي Fahad في المحتوى، لكنها تختلف عن fahad بسبب الحرف الأول. نتيجة equals قيمة منطقية تصلح للاختبار داخل if.','Fahad equals Fahad but differs from fahad in case. equals returns a boolean suitable for an if condition.',
 `String name = "Fahad";
System.out.println(name.equals("Ahmed"));
System.out.println(name.equals("Fahad"));
System.out.println(name.equals("fahad"));
System.out.println(name.toUpperCase());
System.out.println(name.toLowerCase());
System.out.println(name);`,
 'الناتج false ثم true ثم false ثم FAHAD ثم fahad ثم Fahad. تحويل الحالة لم يبدل محتوى النص الأصلي.','Output is false, true, false, FAHAD, fahad, then Fahad. Case conversion did not mutate the original string.',
 'لمقارنة المحتوى اكتب المتغير ثم .equals والنص الآخر. احفظ ناتج التحويل في متغير إذا احتجته لاحقًا.','Compare content by calling .equals with the other string. Store a conversion result if you need it later.',
 '== مع المراجع تسأل هل يشيران إلى الكائن نفسه. equals تقارن المحتوى في String.','For references, == checks object identity. String.equals checks content.');
lesson('string-escape',8,10,11,'المحارف الخاصة داخل النص','Escape Sequences',
 'رمز الهروب يبدأ بشرطة عكسية لتمثيل محرف خاص داخل النص.','An escape sequence starts with a backslash to represent a special character inside a string.',
 'اكتب \\" لاقتباس داخل النص، و\\n لسطر جديد، و\\t لجدولة، و\\\\ لشرطة عكسية واحدة.','Use \\" for an embedded quote, \\n for a newline, \\t for a tab and \\\\ for one backslash.',
 String.raw`System.out.println("My name is \"Fahad\".");
System.out.println("A\nB");
System.out.println("Name\tAge");
System.out.println("C:\\notes");`,
 'الأولى تعرض Fahad بين اقتباسين. الثانية تعرض A وB في سطرين، والثالثة تفصل الحقلين بجدولة، والرابعة تطبع مسارًا بشرطة عكسية واحدة.','The first quotes Fahad. The second prints A and B on two lines, the third inserts a tab, and the fourth displays a path with one backslash.',
 'حدد حدود النص أولًا ثم ضع رمز الهروب داخلها. راجع الشرطات والاقتباسات إذا رفض المترجم نصًا فيه مسار أو اقتباس.','Set the string delimiters first, then place escapes inside them. Check backslashes and quotes when a path or embedded quote fails to compile.',
 'الحرف n وحده يظل حرفًا. التسلسل \\n داخل النص يمثل محرف سطر جديد.','A plain n remains a letter. The sequence \\n inside a string represents a newline.');
lesson('string-immutable',8,12,12,'ثبات النص وإعادة الإسناد','String Immutability',
 'محتوى كائن String ثابت، لكن المتغير يمكن إسناده إلى نص ناتج.','String objects are immutable, but variables can be reassigned to resulting strings.',
 'تخيّل بطاقة مطبوعة لا تتغير حروفها. concat ترجع نتيجة تستطيع حفظها، ويظل النص القديم كما هو.','Think of a printed card whose letters do not change. concat returns a result you can store while the original remains intact.',
 `String name = "Fahad";
String old = name;
name.concat(" Ahmed");
System.out.println(name);
name = name.concat(" Ahmed");
System.out.println(name);
System.out.println(old);`,
 'الناتج Fahad ثم Fahad Ahmed ثم Fahad. أول استدعاء أُهمل ناتجه، والثاني أعاد إسناد name، بينما old ما زال يشير إلى النص الأول.','Output is Fahad, Fahad Ahmed, then Fahad. The first result is discarded. The second reassigns name, while old still refers to the first string.',
 'للاحتفاظ بالنتيجة اكتب name = name.concat(...). هذا يغير مرجع المتغير ولا يعدل حروف الكائن القديم.','Keep the result with name = name.concat(...). This changes the reference, not the old object’s characters.',
 'تصحيح ص١٢: name = name.concat("Ahmed"); لها قوس إغلاق واحد للاستدعاء، لا القوس الزائد في السلايد.','Page 12 correction: name = name.concat("Ahmed"); needs one closing call parenthesis, not the extra one on the slide.');
lesson('exception-types',8,13,16,'شجرة الاستثناءات وأنواعها','Exception Hierarchy and Types',
 'Throwable أصل Error وException. تتفرع RuntimeException من Exception، وIOException مثال للاستثناءات checked.','Throwable is the parent of Error and Exception. RuntimeException extends Exception, while IOException is a checked exception example.',
 'فشل عملية مثل فتح ملف غائب أو قراءة موقع غير صالح قد يغيّر سير التنفيذ. كائن الاستثناء يحمل النوع والمعلومات عن المشكلة.','A failure such as opening a missing file or reading an invalid index can redirect execution. The exception object carries its type and details.',
 `String text = null;
// text.length(); // NullPointerException
int[] a = {1, 2};
// System.out.println(a[2]); // ArrayIndexOutOfBoundsException`,
 'الأسطر المعلقة أمثلة أخطاء وقت التشغيل. NullPointerException من استعمال null ككائن. أما متغير محلي لم تهيئه أصلًا فقراءته خطأ ترجمة، وهو تصحيح لتبسيط ص١٦.','The commented lines illustrate runtime failures. NullPointerException comes from dereferencing null. Reading an uninitialized local variable is instead a compilation error, correcting page 16’s simplification.',
 'RuntimeException وما تحتها unchecked. أنواع checked مثل IOException وFileNotFoundException تحتاج catch أو تصريح throws. المترجم يفحص الالتزام بالمعالجة، لكن الفشل نفسه يقع وقت التشغيل.','RuntimeException subclasses are unchecked. Checked types such as IOException and FileNotFoundException need catch or a throws declaration. The compiler checks that obligation, while the failure itself happens at runtime.',
 'Error عادة مشكلة كبيرة في البيئة مثل نفاد الذاكرة، ولا تمسكها catch(Exception). القسمة الصحيحة على صفر ترمي ArithmeticException، خلاف القسمة العشرية.','Error usually indicates serious runtime conditions such as exhausted memory and is not caught by catch(Exception). Integer division by zero throws ArithmeticException, unlike floating-point division.');
lesson('exception-catch',8,17,19,'سير try وcatch','try and catch Flow',
 'try تحيط بكود قد يفشل، وcatch المطابقة تستقبل الاستثناء وتنفذ المعالجة.','try encloses code that can fail; a matching catch receives the exception and handles it.',
 'عند نجاح try تتجاوز catch. عند الفشل تترك بقية try وتتجه للمعالجة المطابقة، ثم تتابع بعدها إذا انتهت طبيعيًا.','Successful try execution skips catch. Failure skips the rest of try, transfers to a matching handler, and continues afterward if handling completes normally.',
 `try {
    int[] values = {1, 2, 3};
    System.out.println(values[10]);
    System.out.println("Not reached");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Something went wrong.");
}
System.out.println("Continue");`,
 'الموقع 10 غير صالح، فيطبع Something went wrong. ثم Continue. e اسم متغير يحمل الاستثناء، والسطر Not reached لا ينفذ.','Index 10 is invalid, so output is Something went wrong. then Continue. e names the exception object, and Not reached is never printed.',
 'ضع العملية الخطرة في try ونوع الفشل في catch ثم اكتب الاستجابة. catch وحدها غير صالحة، والاستثناء غير المطابق يواصل الانتشار للمستدعي.','Put the risky operation in try, the failure type in catch, and write a response. catch cannot stand alone, and unmatched exceptions propagate to the caller.',
 'الالتقاط لا يعيد التعليمة الفاشلة تلقائيًا ولا يصحح الموقع. اكتب خطة التعافي المناسبة.','Catching does not automatically retry the failed statement or fix the index. Write the intended recovery.');
lesson('exception-finally',8,20,21,'ترتيب finally','finally on Success and Failure',
 'finally تنفذ عند مغادرة try أو catch في سير التنفيذ المعتاد، مع الاستثناء أو بدونه.','finally runs when try or catch exits in normal JVM execution, with or without an exception.',
 'تصلح لأعمال التنظيف مثل إنهاء مورد. هنا نستعمل رسالة حتى يظهر ترتيب التنفيذ للطالب.','It is useful for cleanup such as releasing a resource. Here a message makes the execution order visible.',
 `try {
    int[] a = {1, 2, 3};
    System.out.println(a[10]);
} catch (Exception e) {
    System.out.println("Something went wrong.");
} finally {
    System.out.println("The try catch is finished.");
}`,
 'الناتج رسالة catch ثم finally. لو غيرت 10 إلى 0 يطبع 1 ثم رسالة finally ويتجاوز catch. حتى return من try يمر على finally عادةً.','Output is the catch message followed by finally. Change 10 to 0 and it prints 1 then the finally message, skipping catch. A return normally still runs finally.',
 'اكتب finally بعد try/catch للتنظيف بغض النظر عن نجاح العملية. يمكن أيضًا استعمال try مع finally دون catch لترك الاستثناء ينتشر بعد التنظيف.','Place finally after try/catch for cleanup independent of success. try can also use finally without catch, allowing propagation after cleanup.',
 'تعبير «دائمًا» يفترض استمرار JVM. إنهاء العملية أو خروج JVM قبلها قد يمنع تنفيذ finally.','“Always” assumes continued JVM execution. Process termination or JVM exit can prevent finally from running.');
lesson('exception-throw',8,22,23,'رمي الاستثناء عند رفض قيمة','Throw an Exception',
 'throw تطلق كائن استثناء عندما يقرر الكود أن شرطًا غير مقبول تحقق.','throw raises an exception object when code detects an unacceptable condition.',
 'checkAge تستقبل عمرًا وترفض الأقل من 18. النوع هنا ArithmeticException كما في المحاضرة، مع أن وسيطًا غير صالح يمثّل عادةً بـIllegalArgumentException.','checkAge rejects ages below 18. ArithmeticException preserves the lecture example, although IllegalArgumentException is commonly used for invalid arguments.',
 `class Main {
    static void checkAge(int age) {
        if (age < 18) {
            throw new ArithmeticException("Access denied");
        }
        System.out.println("Access granted");
    }
    public static void main(String[] args) {
        try {
            checkAge(15);
        } catch (ArithmeticException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
 '15 تحقق الشرط فتوقف throw المسار، وcatch تطبع Access denied عبر getMessage(). إرسال 20 يطبع Access granted ويتجاوز catch.','15 meets the rejection condition. throw exits that path and catch prints Access denied via getMessage(). Passing 20 prints Access granted and skips catch.',
 'اكتب الشرط ثم throw new ExceptionType("message"). throw ترمي فعليًا، أما throws في توقيع الدالة فتعلن أن استثناءً قد يخرج منها.','Write the condition and throw new ExceptionType("message"). throw actually raises an exception; throws in a method signature declares a possible outgoing exception.',
 'في السلايد لا توجد معالجة حول الاستدعاء، فينتشر الاستثناء. هنا أضفنا catch لعرض الرسالة وملاحظة المسار.','The slide leaves the call unhandled, so the exception propagates. This teaching example adds catch to display the message and make the path visible.');
lesson('exception-debug',8,24,25,'تتبع الأخطاء وتمرين المحاضرة','Debugging and Lecture Exercise',
 'التتبع يقرأ ما ينفذ فعليًا، ويتبع مسار الاستثناء عند الفشل.','Tracing follows executed statements and switches to exception handling at failure.',
 'في سؤال ناتج، اسأل ماذا طُبع قبل الخطأ وأي catch تطابقه وهل توجد finally. رسالة الاستثناء وحدها ليست أمر طباعة.','For output questions, ask what prints before failure, which catch matches, and whether finally exists. An exception message is not itself a print statement.',
 `try {
    System.out.println("A");
    throw new Exception("B");
} catch (Exception e) {
    System.out.println("C");
} finally {
    System.out.println("D");
}`,
 'الناتج A ثم C ثم D. B رسالة لم نطبعها. في السؤال الثاني new int[3] تسمح بالمواقع 0–2، لذلك arr[3] = 10 تقفز إلى catch وتطبع Error caught.','Output is A, C, then D. B is a message we never print. In exercise 2, new int[3] allows indexes 0–2, so arr[3] = 10 transfers to catch and prints Error caught.',
 'لإصلاح الكود اقرأ رسالة الخطأ كاملة، وافحص التهيئة وحدود الحلقات. اطبع القيم مؤقتًا واعزل أجزاء بالتعليق لتحدد بداية المشكلة.','To debug, read the full error message and check initialization and loop bounds. Print values temporarily and isolate sections with comments to locate the problem.',
 'التعليمة الفاشلة لا تكمل عملها، وبقية try تُتجاوز. سجل فقط الأسطر التي يصلها التنفيذ.','The failed statement does not complete, and the rest of try is skipped. Record only statements execution actually reaches.');
})();
