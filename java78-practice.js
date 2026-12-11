/* Questions derived from the supplied lectures and practical sheets. */
(()=>{
'use strict';
const course=window.COURSE;
const lesson=id=>course.lessons.find(l=>l.id==='java78-'+id);
function choice(topic,n,ar,en,options,optionsEn,correct,why,whyEn){
 const l=lesson(topic),offset=(course.questions.length+1)%options.length;
 const rotate=xs=>xs.slice(offset).concat(xs.slice(0,offset));
 course.questions.push({id:'java78-'+topic+'-mc-'+n,ch:l.ch,type:'mcq',lessonId:l.id,prompt:ar,promptEn:en,
  options:rotate(options),optionsEn:rotate(optionsEn),correct:(correct-offset+options.length)%options.length,
  explain:why,explainEn:whyEn,source:l.source,sourcePages:l.sourcePages});
}
function output(topic,n,code,answer,why,whyEn,ref){
 const l=lesson(topic);
 course.questions.push({id:'java78-'+topic+'-out-'+n,ch:l.ch,type:'output',lessonId:l.id,
  prompt:'اكتب ناتج المقطع داخل main، كل سطر كما يظهر. المقاطع مستقلة.',promptEn:'Write this independent fragment’s output when placed inside main, preserving line order.',
  code,answer,explain:why,explainEn:whyEn,source:ref||l.source,sourcePages:ref?[ref.from]:l.sourcePages});
}
const mc=choice;
mc('array-create',1,'ماذا تحتوي new int[5] قبل تعبئتها؟','What does new int[5] contain before assignment?',
 ['خمسة أصفار','لا توجد خانات','الأعداد 1 إلى 5','قيم عشوائية'],['Five zeros','No elements','Values 1 through 5','Random values'],0,
 'يُحجز العدد المطلوب وتبدأ عناصر int بالقيمة 0.','The requested elements are allocated and int elements default to zero.');
output('array-create',1,'int[] a = new int[3];\na[1] = 8;\nSystem.out.println(a[0]);\nSystem.out.println(a[1]);','0\n8','الموقع صفر لم يتغير، والثاني خزّن 8.','Index zero retains its default; index one stores 8.');
mc('array-index',1,'مصفوفة طولها 5، أي وصول خارج الحدود؟','Which access is invalid for a length-five array?',
 ['a[5]','a[0]','a[4]','a[a.length-1]'],['a[5]','a[0]','a[4]','a[a.length-1]'],0,
 'الفهارس الصحيحة من 0 إلى 4.','Valid indexes are 0 through 4.');
output('array-index',1,'int[] a = {10, 20, 30};\na[1] = 25;\nSystem.out.println(a[1]);\nSystem.out.println(a.length);','25\n3','الإسناد يغير القيمة، وليس الطول.','Assignment changes the value, not the length.');
mc('array-for',1,'أي شرط يمر على كل المواقع بأمان مع i تبدأ بصفر؟','Which condition safely visits every element when i starts at zero?',
 ['i < a.length','i <= a.length','i > a.length','i == a.length'],['i < a.length','i <= a.length','i > a.length','i == a.length'],0,
 'توقف قبل الموقع المساوي للطول.','Stop before the index reaches the length.');
output('array-for',1,'int[] a = {2, 4, 6};\nfor (int i = 0; i < a.length; i++) {\n    a[i] += 1;\n}\nSystem.out.println(a[0]);\nSystem.out.println(a[2]);','3\n7','تزور الحلقة المواقع الثلاثة وتزيد كل قيمة واحدًا.','The loop visits all three indexes and increments every value.');
mc('array-each',1,'في for(int value : a)، ماذا يمثل value؟','What does value represent in for(int value : a)?',
 ['قيمة العنصر الحالي','موقع العنصر دائمًا','طول المصفوفة','مرجع المصفوفة كاملة'],['The current element value','Always its index','The array length','The whole array reference'],0,
 'المتغير يأخذ قيمة عنصر في كل دورة.','The variable receives an element value each iteration.');
output('array-each',1,'int[] a = {2, 4};\nfor (int value : a) {\n    value = 99;\n}\nSystem.out.println(a[0]);','2','تغيير نسخة int المحلية لا يستبدل عنصر المصفوفة.','Reassigning the local int does not replace the array element.');
mc('array-average',1,'sum=28 وlength=5، أي تعبير يحفظ 5.6؟','With sum=28 and length=5, which expression retains 5.6?',
 ['(double) sum / length','(double) (sum / length)','sum / length','sum * length'],['(double) sum / length','(double) (sum / length)','sum / length','sum * length'],0,
 'التحويل يجب أن يحصل قبل القسمة الصحيحة.','Convert an operand before integer division occurs.');
output('array-average',1,'int[] a = {2, 3, 5};\nint sum = 0;\nfor (int n : a) sum += n;\nSystem.out.println(sum);\nSystem.out.println((double) sum / a.length);','10\n3.3333333333333335','المجموع 10 والقسمة على 3 عشرية.','The sum is 10, divided by 3 in floating point.');
mc('array-2d',1,'int[][] a={{1,4,2},{3,6,8}}؛ ما a[1][2]؟','For int[][] a={{1,4,2},{3,6,8}}, what is a[1][2]?',
 ['8','6','2','خطأ حدود'],['8','6','2','Out-of-bounds error'],0,
 'الفهرس 1 للصف الثاني و2 للعمود الثالث.','Row index 1 selects the second row; column 2 selects its third element.');
output('array-2d',1,'int[][] a = {{1, 4, 2}, {3, 6, 8}};\nSystem.out.println(a.length);\nSystem.out.println(a[0].length);','2\n3','الطول الخارجي للصفوف وطول الصف الأول للأعمدة.','The outer length counts rows and the first row length counts its columns.');
mc('array-matrix-add',1,'أي تعليمة تجمع عنصرين متناظرين؟','Which statement adds matching matrix entries?',
 ['sum[i][j] = a[i][j] + b[i][j];','sum[i][j] = a[i][j] * b[i][j];','sum[i][j] = a[j][i];','sum = a + b;'],
 ['sum[i][j] = a[i][j] + b[i][j];','sum[i][j] = a[i][j] * b[i][j];','sum[i][j] = a[j][i];','sum = a + b;'],0,
 'الجمع يستخدم نفس إحداثيي الصف والعمود للمصفوفتين.','Addition uses the same row and column in both matrices.');
output('array-matrix-add',1,'int[][] a = {{2, 3, 4}, {5, 2, 3}};\nint[][] b = {{-4, 5, 3}, {5, 6, 3}};\nSystem.out.println(a[0][0] + b[0][0]);\nSystem.out.println(a[1][2] + b[1][2]);','-2\n6','2+(-4)=-2 و3+3=6.','2+(-4)=-2 and 3+3=6.');
mc('array-multiply',1,'هل الضرب المصفوفي المعتاد بين 2×3 و2×3 معرف؟','Is ordinary multiplication of a 2×3 matrix by a 2×3 matrix defined?',
 ['لا، 3 لا تساوي 2','نعم لأن الأبعاد متساوية','نعم وهو جمع النظائر','فقط إن كانت القيم موجبة'],['No, 3 does not equal 2','Yes, because dimensions match','Yes, it is elementwise addition','Only for positive entries'],0,
 'عدد أعمدة الأولى يجب أن يساوي عدد صفوف الثانية.','The first column count must equal the second row count.');
output('array-multiply',1,'int[][] a = {{2, 3, 4}, {5, 2, 3}};\nint[][] b = {{-4, 5, 3}, {5, 6, 3}};\nSystem.out.println(a[0][0] * b[0][0]);','-8','هذه عملية على عنصرين متناظرين فقط، وليست الضرب المصفوفي المعتاد.','This multiplies corresponding entries only, not ordinary matrix multiplication.');
mc('string-create',1,'أي تصريح نص صحيح؟','Which is a valid String declaration?',
 ['String name = "Fahad";','string name = "Fahad";','String name = Fahad;','String name = \'Fahad\';'],
 ['String name = "Fahad";','string name = "Fahad";','String name = Fahad;','String name = \'Fahad\';'],0,
 'String تبدأ بحرف كبير والمحتوى بين اقتباسين مزدوجين.','String starts with a capital S and content uses double quotes.');
output('string-create',1,'String a = "Fahad";\nString b = new String("Fahad");\nSystem.out.println(a);\nSystem.out.println(b);','Fahad\nFahad','الصيغتان تحفظان المحتوى نفسه.','Both forms hold the same character content.');
mc('string-length-concat',1,'ما طول "Microsoft Windows"؟','What is the length of "Microsoft Windows"?',
 ['17','16','18','9'],['17','16','18','9'],0,'9+1+7=17 مع احتساب الفراغ.','9+1+7=17, including the space.');
output('string-length-concat',1,'String a = "Fahad";\nString b = "Ahmed";\nSystem.out.println(a.concat(b));\nSystem.out.println((a + " " + b).length());','FahadAhmed\n11','concat لا تضيف الفراغ بنفسها، والاسم الكامل بطول 11.','concat adds no space automatically; the spaced full name has length 11.');
mc('string-search',1,'إذا لم تجد indexOf النص المطلوب، ماذا تعيد؟','What does indexOf return for an absent match?',
 ['-1','0','null','ترمي استثناءً دائمًا'],['-1','0','null','Always throws'],0,
 '-1 علامة عدم العثور وليست موقعًا صالحًا.','-1 signals no match and is not a valid index.');
output('string-search',1,'String company = "Microsoft";\nSystem.out.println(company.charAt(4));\nSystem.out.println(company.indexOf(\'o\'));','o\n4','أول o موقعها 4 في Microsoft.','The first o in Microsoft is at index 4.');
mc('string-compare-case',1,'أي تعبير يقارن المحتوى مع مراعاة الحالة؟','Which expression compares content case-sensitively?',
 ['a.equals(b)','a == b','a = b','a.length()'],['a.equals(b)','a == b','a = b','a.length()'],0,
 'equals تقارن محارف String لا هوية المرجع.','String.equals compares characters, not reference identity.');
output('string-compare-case',1,'String s = "Fahad";\nSystem.out.println(s.equals("fahad"));\nSystem.out.println(s.toUpperCase());\nSystem.out.println(s);','false\nFAHAD\nFahad','المقارنة حساسة للحالة والتحويل لا يعدل الأصل.','Comparison is case-sensitive and conversion leaves the original intact.');
mc('string-escape',1,'أي تسلسل داخل النص يبدأ سطرًا جديدًا؟','Which sequence inside a string starts a new line?',
 ['\\n','\\t','\\\\','n'],['\\n','\\t','\\\\','n'],0,'\\n محرف سطر جديد و\\t جدولة.','\\n is a newline and \\t a tab.');
output('string-escape',1,String.raw`System.out.println("A\nB");`,'A\nB','رمز السطر الجديد يفصل A وB.','The newline escape separates A and B.');
mc('string-immutable',1,'كيف تحتفظ بناتج s.concat("!") في s؟','How do you retain s.concat("!") in s?',
 ['s = s.concat("!");','s.concat("!"); فقط','s[0] = "!";','s.length = 1;'],['s = s.concat("!");','Only s.concat("!");','s[0] = "!";','s.length = 1;'],0,
 'الإسناد يحتفظ بالمرجع الناتج دون تعديل النص القديم.','Assignment retains the result without mutating the old string.');
output('string-immutable',1,'String s = "Hi";\ns.concat("!");\nSystem.out.println(s);\ns = s.concat("!");\nSystem.out.println(s);','Hi\nHi!','أول نتيجة أهملت والثانية حُفظت.','The first result is discarded and the second is retained.');
mc('exception-types',1,'ما سبب NullPointerException هنا؟','Which operation causes NullPointerException?',
 ['استدعاء length على مرجع String قيمته null','قراءة متغير محلي لم يهيأ أصلًا','كتابة اسم صنف خاطئ','نسيان فاصلة منقوطة'],
 ['Calling length on a null String reference','Reading an uninitialized local variable','Misspelling a class name','Missing a semicolon'],0,
 'استعمال null ككائن يسبب استثناءً، أما الأمثلة الأخرى فأخطاء ترجمة.','Dereferencing null causes a runtime exception; the other examples are compilation errors.');
mc('exception-types',2,'أي نوع checked يجب التعامل معه أو التصريح به؟','Which checked type must be caught or declared?',
 ['IOException','RuntimeException','NullPointerException','ArithmeticException'],['IOException','RuntimeException','NullPointerException','ArithmeticException'],0,
 'IOException checked، والثلاثة الأخرى ضمن فرع RuntimeException.','IOException is checked; the other three are in the RuntimeException branch.');
output('exception-types',1,'try {\n    String s = null;\n    System.out.println(s.length());\n} catch (NullPointerException e) {\n    System.out.println("Null");\n}','Null','محاولة استدعاء length على null تنقل التنفيذ للمعالجة.','Invoking length on null transfers control to the handler.');
mc('exception-catch',1,'ماذا يحدث لبقية try بعد الاستثناء؟','What happens to remaining try statements after an exception?',
 ['تُتجاوز وينتقل التنفيذ إلى المعالجة المطابقة','تنفذ كلها ثم catch','تعاد try تلقائيًا','تطبع رسالة الاستثناء تلقائيًا دائمًا'],
 ['They are skipped and matching handling runs','They all run before catch','try automatically retries','The exception message always prints automatically'],0,
 'الفشل يقطع المسار الحالي، ولا يعيد المحاولة تلقائيًا.','The failure interrupts the current path without an automatic retry.');
output('exception-catch',1,'try {\n    int[] arr = new int[3];\n    arr[3] = 10;\n} catch (Exception e) {\n    System.out.println("Error caught");\n}','Error caught','هذا تمرين ص٢٥: الفهارس 0–2 فقط.','Lecture page 25 exercise: only indexes 0–2 exist.',{href:'docs/csc2302/lecture-08.pdf',from:25,to:25});
mc('exception-finally',1,'لو لم تفشل try، ماذا ينفذ بعدها؟','If try succeeds, which blocks run?',
 ['تُتجاوز catch وتنفذ finally','catch فقط','لا تنفذ finally','تُرمى Exception تلقائيًا'],['catch is skipped and finally runs','Only catch','finally does not run','An Exception is automatically thrown'],0,
 'finally مرتبطة بمغادرة الكتلة، وليست مشروطة بوقوع الخطأ.','finally runs on leaving the block, not only after failure.');
output('exception-finally',1,'try {\n    System.out.println("OK");\n} catch (Exception e) {\n    System.out.println("Error");\n} finally {\n    System.out.println("Done");\n}','OK\nDone','try تنجح فتتجاوز catch وتصل finally.','try succeeds, skips catch and reaches finally.');
mc('exception-throw',1,'ما وظيفة throw مقارنة بـthrows؟','How does throw differ from throws?',
 ['throw ترمي كائن استثناء وthrows تصريح في التوقيع','كلاهما أمر طباعة','throws تمسك الاستثناء','throw تعيد المحاولة'],
 ['throw raises an exception object; throws declares in a signature','Both print text','throws catches exceptions','throw retries'],0,
 'إطلاق الحدث يختلف عن إعلان احتمال خروجه من الدالة.','Raising an exception differs from declaring that a method may propagate it.');
output('exception-throw',1,'try {\n    throw new ArithmeticException("Denied");\n} catch (ArithmeticException e) {\n    System.out.println(e.getMessage());\n}','Denied','الرسالة تظهر لأن catch طلبت طباعتها عبر getMessage.','The message appears because catch explicitly prints getMessage.');
mc('exception-debug',1,'في throw new Exception("B")، متى تظهر B في الناتج؟','When does B appear after throw new Exception("B")?',
 ['عند طباعة الرسالة أو تقرير استثناء غير معالج','دائمًا حتى لو لم نطبعها','قبل أي سطر في try','هي كلمة محجوزة للطباعة'],
 ['When explicitly printed or reported as unhandled','Always without printing','Before any try statement','It is a print keyword'],0,
 'الرسالة بيانات داخل كائن الاستثناء.','The message is data in the exception object.');
output('exception-debug',1,lesson('exception-debug').code,'A\nC\nD','تطبع A ثم catch تطبع C ثم finally تطبع D، ولا تطبع الرسالة B.','A prints, catch prints C, then finally prints D. The message B is not printed.');

function program(body){return 'public class Main {\n    public static void main(String[] args) {\n'+body.split('\n').map(s=>'        '+s).join('\n')+'\n    }\n}';}
function writing(id,topic,title,en,prompt,promptEn,body,checks,checksEn,why,whyEn){
 const l=lesson(topic),file=l.ch===7?'practice-07.pdf':'practice-08.pdf';
 course.writing.push({id:'java78-write-'+id,ch:l.ch,type:'code',lessonId:l.id,title,titleEn:en,prompt,promptEn,
  starter:'',solution:program(body),checks,checksEn,explain:why,explainEn:whyEn,
  hint:'اكتب حلًا ثم قارن بالنموذج. الفحص النصي يراجع علامات محددة، والتقييم الذاتي يتيح مراجعة الحل المكافئ.',
  hintEn:'Write a solution, then compare with the reference. Pattern checks inspect selected features; self-assessment supports equivalent solutions.',
  source:{href:'docs/csc2302/'+file,from:1,to:1},sourcePages:[1]});
}
writing('array-access','array-index','ورقة المصفوفات — سؤال ١','Array Sheet — Question 1',
 'أنشئ numbers={10,20,30,40,50}، ثم اطبع أول عنصر والثالث والأخير وطول المصفوفة بالترتيب.',
 'Create numbers={10,20,30,40,50}. Print the first, third and last elements, then the length, in that order.',
 'int[] numbers = {10, 20, 30, 40, 50};\nSystem.out.println(numbers[0]);\nSystem.out.println(numbers[2]);\nSystem.out.println(numbers[numbers.length - 1]);\nSystem.out.println(numbers.length);',
 [['تعريف القيم','int\\s*\\[\\s*\\]\\s+numbers\\s*=\\s*\\{\\s*10\\s*,\\s*20\\s*,\\s*30\\s*,\\s*40\\s*,\\s*50\\s*\\}'],['قراءة أول وثالث عنصر','numbers\\s*\\[\\s*0\\s*\\][\\s\\S]*numbers\\s*\\[\\s*2\\s*\\]'],['قراءة الطول','numbers\\.length']],
 ['Declare the specified integer array','Read the first and third elements','Use the array length'],
 'الناتج 10 ثم 30 ثم 50 ثم 5. أول موقع صفر والثالث 2 والأخير length-1.','Output is 10, 30, 50 and 5. The indexes are zero, two, and length-1.');
writing('array-update','array-index','ورقة المصفوفات — سؤال ٢','Array Sheet — Question 2',
 'أنشئ values={5,15,25,35,45} واطبع الموقع 1. غيّر الموقع 1 إلى 20 والموقع 3 إلى 40، ثم اطبعهما.',
 'Create values={5,15,25,35,45} and print index 1. Set indexes 1 and 3 to 20 and 40, then print both.',
 'int[] values = {5, 15, 25, 35, 45};\nSystem.out.println(values[1]);\nvalues[1] = 20;\nvalues[3] = 40;\nSystem.out.println(values[1]);\nSystem.out.println(values[3]);',
 [['المصفوفة','int\\s*\\[\\s*\\]\\s+values'],['تحديث الأول المطلوب','values\\s*\\[\\s*1\\s*\\]\\s*=\\s*20'],['تحديث الثاني المطلوب','values\\s*\\[\\s*3\\s*\\]\\s*=\\s*40']],
 ['Declare values','Assign 20 at index 1','Assign 40 at index 3'],
 'الناتج 15 ثم 20 ثم 40. الطباعة الأولى قبل تعديل الموقع.','Output is 15, 20 and 40. The first print occurs before updating the index.');
writing('array-marks','array-average','ورقة المصفوفات — سؤال ٣','Array Sheet — Question 3',
 'أنشئ marks={70,80,90,60,100}. اطبع الأول، ثم مجموع الأول والثاني، ثم متوسط جميع العناصر.',
 'Create marks={70,80,90,60,100}. Print the first value, the sum of the first two, and the average of all values.',
 'int[] marks = {70, 80, 90, 60, 100};\nSystem.out.println(marks[0]);\nint pairSum = marks[0] + marks[1];\nint total = 0;\nfor (int mark : marks) total += mark;\ndouble average = (double) total / marks.length;\nSystem.out.println(pairSum);\nSystem.out.println(average);',
 [['المصفوفة','int\\s*\\[\\s*\\]\\s+marks'],['جمع أول عنصرين','marks\\s*\\[\\s*0\\s*\\]\\s*\\+\\s*marks\\s*\\[\\s*1\\s*\\]'],['حساب المتوسط العشري','double\\s+average\\s*='],['الطباعة','System\\.out\\.println']],
 ['Declare marks','Add the first two entries','Calculate a floating-point average','Print the requested results'],
 'الأول 70 ومجموع أول عنصرين 150. المجموع الكلي 400 والمتوسط 80.0، وهما حسابان مختلفان.','The first value is 70 and the first-pair sum is 150. The total is 400 and the average 80.0. These are separate calculations.');
writing('array-grid','array-2d','ورقة المصفوفات — سؤال ٤','Array Sheet — Question 4',
 'أنشئ numbers بصفوف {10,20,30} و{40,50,60} و{70,80,90}. اطبع [1][2]، ثم اجعل [0][1]=25، واطبع الكل بحلقات متداخلة ثم عدد الصفوف.',
 'Create numbers with rows {10,20,30}, {40,50,60}, {70,80,90}. Print [1][2], set [0][1]=25, print all values with nested loops, then print the row count.',
 'int[][] numbers = {{10, 20, 30}, {40, 50, 60}, {70, 80, 90}};\nSystem.out.println(numbers[1][2]);\nnumbers[0][1] = 25;\nfor (int i = 0; i < numbers.length; i++) {\n    for (int j = 0; j < numbers[i].length; j++) {\n        System.out.print(numbers[i][j] + " ");\n    }\n    System.out.println();\n}\nSystem.out.println(numbers.length);',
 [['مصفوفة ثنائية','int\\s*\\[\\s*\\]\\s*\\[\\s*\\]\\s+numbers'],['تعديل العنصر','numbers\\s*\\[\\s*0\\s*\\]\\s*\\[\\s*1\\s*\\]\\s*=\\s*25'],['حلقتان','for\\s*\\([\\s\\S]*for\\s*\\('],['عدد الصفوف','numbers\\.length']],
 ['Declare a two-dimensional array','Update row 0 column 1','Use nested loops','Use the row count'],
 'الناتج يبدأ 60، ثم الصفوف 10 25 30 / 40 50 60 / 70 80 90، ثم 3.','Output starts with 60, then rows 10 25 30 / 40 50 60 / 70 80 90, and finally 3.');
writing('string-sheet','string-length-concat','ورقة دوال النصوص — جميع المتطلبات','String Methods Sheet — All Requirements',
 'أنشئ company="Microsoft" وproduct="Windows". كوّن fullName بفراغ باستخدام concat. اطبع طولها، وحرف company عند 4، وموقع أول o، وموقع Windows في fullName، ثم fullName بأحرف كبيرة وcompany بصغيرة. قارن company مع product، ثم اطبع company الأصلية.',
 'Create company="Microsoft" and product="Windows". Use concat to build fullName with a space. Print its length, company’s character at 4, first o position, and Windows position in fullName. Print uppercase fullName and lowercase company. Compare company with product, then print the original company.',
 'String company = "Microsoft";\nString product = "Windows";\nString fullName = company.concat(" ").concat(product);\nSystem.out.println(fullName.length());\nSystem.out.println(company.charAt(4));\nSystem.out.println(company.indexOf(\'o\'));\nSystem.out.println(fullName.indexOf("Windows"));\nSystem.out.println(fullName.toUpperCase());\nSystem.out.println(company.toLowerCase());\nSystem.out.println(company.equals(product));\nSystem.out.println(company);',
 [['تعريف النصين','String\\s+company\\s*=\\s*"Microsoft"[\\s\\S]*String\\s+product\\s*=\\s*"Windows"'],['استعمال الدمج','concat\\s*\\('],['الطول والحرف والبحث','length\\s*\\([\\s\\S]*charAt\\s*\\([\\s\\S]*indexOf\\s*\\('],['تحويل الحالة والمقارنة','toUpperCase\\s*\\([\\s\\S]*toLowerCase\\s*\\([\\s\\S]*equals\\s*\\('],['عرض الأصل','println\\s*\\(\\s*company\\s*\\)']],
 ['Declare both specified strings','Use concat','Use length, charAt and indexOf','Use both case methods and equals','Print the original company'],
 'الناتج 17 ثم o ثم 4 ثم 10 ثم MICROSOFT WINDOWS ثم microsoft ثم false ثم Microsoft. ظهور الأصل أخيرًا يوضح أن تحويل الحالة لم يعدّله.','Output is 17, o, 4, 10, MICROSOFT WINDOWS, microsoft, false, then Microsoft. The last line demonstrates that conversion did not mutate the original.');
})();
