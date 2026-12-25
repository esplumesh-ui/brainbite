const tracks=[
{title:"Python",icon:"🐍",desc:"Syntax, data types, functions, OOP, exceptions and core concepts.",level:"Beginner → Advanced",questions:[
["What is the difference between a list and a tuple in Python?",["A list is immutable; tuple is mutable","A list is mutable; tuple is immutable","Both are immutable","Both are mutable"],1,"Lists can be changed after creation; tuples cannot be changed (although a tuple may contain mutable objects)."],
["What does the __init__ method do?",["Deletes an object","Initialises a new object's state","Imports a module","Prints an object"],1,"__init__ is an initialiser called after an instance is created. It commonly assigns instance attributes."],
["Which keyword handles an exception?",["catch","error","except","final"],2,"Python uses try and except blocks to catch and handle exceptions."],
["What is a Python dictionary?",["An ordered set of values only","A key-value mapping","A sequence of characters","A compiled file"],1,"A dictionary maps unique, hashable keys to values."],
["What does len() return?",["Memory size in bytes","Number of items","Last index","Data type"],1,"len() returns the number of items in a container or sequence."],
["What is a lambda function?",["An anonymous function expression","A class constructor","A loop","A package manager"],0,"lambda creates a small anonymous function consisting of a single expression."],
["Which statement creates a generator?",["return x","yield x","break x","global x"],1,"yield produces values lazily and suspends the generator between iterations."],
["What is the purpose of self in an instance method?",["Refers to the current instance","Creates a global variable","Imports a class","Stops inheritance"],0,"self is the conventional first parameter used to access the current instance's attributes and methods."]
]},
{title:"SQL",icon:"🗄️",desc:"SELECT, joins, grouping, subqueries, indexes and database fundamentals.",level:"Beginner → Advanced",questions:[
["Which clause filters rows before grouping?",["HAVING","ORDER BY","WHERE","GROUP BY"],2,"WHERE filters individual rows before GROUP BY forms groups."],
["Which JOIN returns only matching rows from both tables?",["LEFT JOIN","INNER JOIN","CROSS JOIN","FULL JOIN"],1,"INNER JOIN returns rows where the join condition matches in both tables."],
["Which clause filters grouped results?",["WHERE","HAVING","LIMIT","DISTINCT"],1,"HAVING filters groups after aggregation."],
["What does COUNT(*) count?",["Only non-NULL values in one column","All rows","Only unique rows","Columns"],1,"COUNT(*) counts rows, including rows containing NULL values."],
["Which command removes all rows but keeps the table structure?",["DROP","ALTER","TRUNCATE","RENAME"],2,"TRUNCATE removes all rows while retaining the table definition; transaction and identity behaviour varies by database."],
["What is a primary key?",["A key that allows duplicates","A unique, non-null row identifier","A sorting column","A foreign database"],1,"A primary key uniquely identifies each row and cannot contain NULL."],
["What is an index mainly used for?",["Encrypting data","Improving data retrieval speed","Replacing constraints","Backing up a table"],1,"Indexes can speed up reads, at the cost of storage and additional write work."],
["Which function ranks rows without gaps for ties?",["RANK()","DENSE_RANK()","ROW_NUMBER()","NTILE()"],1,"DENSE_RANK assigns the same rank to ties and leaves no gaps in subsequent ranks."]
]},
{title:"HTML & CSS",icon:"🎨",desc:"Semantic HTML, forms, selectors, box model, Flexbox and responsive layouts.",level:"Beginner → Intermediate",questions:[
["What does semantic HTML provide?",["Only visual styling","Meaningful structure to content","Database access","JavaScript execution"],1,"Semantic elements communicate the role of content to browsers, assistive technology and developers."],
["Which CSS property controls space inside an element's border?",["margin","padding","outline","gap"],1,"Padding is the inner spacing between content and border."],
["What is the CSS box model order from inside outward?",["Margin, border, padding, content","Content, padding, border, margin","Content, margin, border, padding","Border, content, margin, padding"],1,"The box model consists of content, padding, border and margin from inside to outside."],
["Which attribute connects a label to an input?",["name","for","action","target"],1,"The label's for value should match the input's id."],
["What does display:flex enable?",["Grid-only layout","Flexible one-dimensional layout","Database flex fields","Image compression"],1,"Flexbox is designed for arranging items along a row or column."],
["Which unit is relative to the root font size?",["em","rem","px","vh"],1,"rem is relative to the root element's font size."],
["What is a media query used for?",["Responsive styling based on conditions","Submitting forms","Loading SQL","Creating HTML tags"],0,"Media queries apply CSS when conditions such as viewport width are met."],
["Which element is best for the main navigation landmark?",["<div>","<nav>","<span>","<b>"],1,"The nav element represents a section of navigation links."]
]},
{title:"JavaScript",icon:"⚡",desc:"Variables, scope, arrays, promises, DOM, events and modern JavaScript.",level:"Beginner → Advanced",questions:[
["Which declaration is block-scoped and cannot be reassigned?",["var","let","const","static"],2,"const is block-scoped and prevents reassignment of the binding; objects it references can still be mutated."],
["What does === compare?",["Values after coercion","Value and type without coercion","Only types","Object keys"],1,"Strict equality compares values without converting different types."],
["What is a Promise?",["A loop","An object representing eventual completion or failure","A CSS rule","A synchronous callback"],1,"A Promise represents the eventual result of an asynchronous operation."],
["Which method selects an element by CSS selector?",["getElementById only","querySelector","selectCSS","findElement"],1,"querySelector returns the first element matching a CSS selector."],
["What does Array.map() return?",["The original array only","A new array of transformed values","A boolean","An object"],1,"map creates a new array by applying a callback to each element."],
["What is event bubbling?",["An event moving from target toward ancestors","An event being deleted","A timer repeating","A page reload"],0,"In bubbling, an event propagates from the target element up through its ancestors."],
["What does async function return?",["Always a string","A Promise","A DOM node","A generator"],1,"Calling an async function always returns a Promise."],
["What is a closure?",["A CSS selector","A function retaining access to its lexical scope","A closed browser tab","A loop condition"],1,"A closure combines a function with references to its surrounding lexical environment."]
]},
{title:"React",icon:"⚛️",desc:"Components, props, state, hooks, rendering, events and React patterns.",level:"Beginner → Advanced",questions:[
["What are props in React?",["Internal mutable state","Inputs passed from parent to child","CSS classes only","Database records"],1,"Props are read-only inputs passed to a component by its parent."],
["Which Hook manages local component state?",["useEffect","useState","useRef","useMemo"],1,"useState adds state to a function component and returns its value and setter."],
["When does useEffect run by default?",["Only once ever","After every committed render","Before render","Only on clicks"],1,"Without a dependency array, an effect runs after every commit; dependencies can limit when it reruns."],
["Why are keys used when rendering lists?",["To style elements","To help React identify items between renders","To create routes","To store passwords"],1,"Stable keys help React track list items when items are inserted, removed or reordered."],
["What is a controlled input?",["An input whose value is driven by React state","An input without a label","An HTML-only input","An input disabled forever"],0,"A controlled input receives its value from state and updates through an event handler."],
["What does lifting state up mean?",["Moving shared state to a common parent","Moving CSS to a child","Deleting state","Using local storage"],0,"Shared state is moved to the closest common ancestor of components that need it."],
["What is JSX?",["A database","A syntax extension for describing UI in JavaScript","A CSS framework","A browser API"],1,"JSX lets developers write markup-like syntax in JavaScript; build tooling transforms it."],
["What is the purpose of useRef?",["Trigger every render","Hold a mutable value or DOM reference without causing a render","Fetch API data only","Replace props"],1,"Updating a ref does not trigger a re-render, making it useful for DOM references and persistent mutable values."]
]},
{title:"WordPress & PHP",icon:"🌐",desc:"WordPress core, themes, plugins, hooks, security, PHP and MySQL.",level:"Beginner → Advanced",questions:[
["What is a WordPress hook?",["A database backup","A way to let code interact with WordPress at specific points","A theme image","A login password"],1,"Actions and filters are hooks that allow code to run or modify data at defined points."],
["What is the difference between an action and a filter?",["No difference","Actions run code; filters modify and return data","Filters create users","Actions only style pages"],1,"Actions perform tasks; filters receive data, modify it and return it."],
["Where should custom functionality generally live?",["Parent theme files only","A suitable plugin or child theme, depending on purpose","WordPress core files","Random uploads"],1,"A plugin is usually best for functionality that should survive theme changes; presentation-specific changes may belong in a child theme."],
["Which PHP symbol begins a variable name?",["#","$","@","&"],1,"PHP variables begin with the dollar sign."],
["What does esc_html() do in WordPress?",["Runs SQL","Escapes text for safe HTML output","Hashes a password","Creates a user"],1,"esc_html() encodes special characters for safe display in HTML text context."],
["What is a nonce used for in WordPress?",["A replacement for authentication","Helping protect against CSRF","Compressing images","Creating backups"],1,"WordPress nonces help verify intent and mitigate CSRF; they are not authentication or access control."],
["Which API should be used for safe database queries in WordPress?",["Direct string concatenation","$wpdb->prepare()","echo SQL","eval()"],1,"$wpdb->prepare() prepares SQL with placeholders to help prevent SQL injection."],
["What is a child theme?",["A theme that inherits another theme's functionality and styling","A plugin","A database table","A page builder"],0,"A child theme inherits a parent theme and lets you customise it without directly editing parent files."]
]},
{title:"HR Interview",icon:"🤝",desc:"Self-introduction, strengths, teamwork, conflict, goals and workplace scenarios.",level:"All levels",questions:[
["What is a strong way to answer 'Tell me about yourself'?",["Repeat your entire CV","Give a concise, role-relevant summary of skills and evidence","Discuss unrelated personal details","Say only your name"],1,"Structure a brief present-past-future summary, highlighting relevant skills and one concrete achievement."],
["How should you answer 'What is your weakness?'",["Claim you have no weaknesses","Name a genuine manageable area and explain steps taken to improve","Blame your manager","Avoid answering"],1,"Choose a real but non-critical weakness and show specific actions and progress."],
["What should you do if you do not know an interview answer?",["Invent an answer","Be honest, explain your reasoning and how you would find out","Stay silent","Change the topic"],1,"Honesty plus a structured approach demonstrates learning ability and problem solving."],
["How should you describe a team conflict?",["Blame the other person","Explain the situation, your actions and the constructive outcome","Share confidential details","Say conflict never happens"],1,"Use a concise STAR example focused on listening, resolution and the result."],
["What does STAR stand for?",["Skills, Task, Action, Review","Situation, Task, Action, Result","Summary, Target, Answer, Result","Situation, Time, Aim, Response"],1,"STAR structures behavioural answers around Situation, Task, Action and Result."],
["How should you respond to salary expectations?",["Give an unsupported extreme number","Research a realistic range and discuss it professionally","Say salary never matters","Refuse to discuss"],1,"Use market research, your experience and role scope to give a considered range while staying open to discussion."],
["What is a good question to ask an interviewer?",["When can I take leave? only","What would success look like in the first 90 days?","Can I skip onboarding?","No questions"],1,"Ask role-focused questions about expectations, team practices or success measures."],
["How should you explain a career gap?",["Hide it with false dates","Be truthful, concise and mention relevant learning or activities","Criticise previous employers","Avoid all context"],1,"A direct, factual explanation with evidence of readiness is usually strongest."]
]}
];
const allQuestions=tracks.flatMap(t=>t.questions.map(q=>({...{category:t.title},q})));
const grid=document.getElementById('categoryGrid');
function renderTracks(filter=''){grid.innerHTML='';tracks.filter(t=>(t.title+' '+t.desc+' '+t.questions.flat().join(' ')).toLowerCase().includes(filter.toLowerCase())).forEach(t=>{const el=document.createElement('article');el.className='category';el.tabIndex=0;el.innerHTML=`<div class="cat-icon">${t.icon}</div><h3>${t.title}</h3><p>${t.desc}</p><div class="cat-bottom"><span>${t.questions.length} starter questions</span><span>${t.level} →</span></div>`;el.addEventListener('click',()=>startTrack(t));el.addEventListener('keydown',e=>{if(e.key==='Enter')startTrack(t)});grid.append(el)})}
document.getElementById('search').addEventListener('input',e=>renderTracks(e.target.value));renderTracks();
let quiz=[],index=0,score=0,answered=false;const $=id=>document.getElementById(id);
function startTrack(track){quiz=track.questions.map(q=>({category:track.title,q}));begin();$('practice').scrollIntoView({behavior:'smooth'})}
function begin(){index=0;score=0;answered=false;$('score').textContent='0';$('feedback').textContent='';$('nextBtn').textContent='Next question →';renderQuestion()}
function renderQuestion(){answered=false;const item=quiz[index];$('quizCategory').textContent=item.category.toUpperCase();$('quizCount').textContent=`Question ${index+1} / ${quiz.length}`;$('questionText').textContent=item.q[0];$('options').innerHTML='';$('feedback').textContent='';$('nextBtn').disabled=true;$('quizProgress').style.width=`${index/quiz.length*100}%`;item.q[1].forEach((answer,i)=>{const b=document.createElement('button');b.className='option';b.textContent=`${String.fromCharCode(65+i)}. ${answer}`;b.addEventListener('click',()=>choose(i));$('options').append(b)})}
function choose(choice){if(answered)return;answered=true;const q=quiz[index].q;[...$('options').children].forEach((b,i)=>{b.disabled=true;if(i===q[2])b.classList.add('correct');if(i===choice&&choice!==q[2])b.classList.add('wrong')});if(choice===q[2]){score++;$('score').textContent=score;$('feedback').textContent='Correct! '+q[3]}else{$('feedback').textContent='Not quite. '+q[3]}$('nextBtn').disabled=false;$('nextBtn').textContent=index===quiz.length-1?'See results':'Next question →'}
$('nextBtn').addEventListener('click',()=>{if(!answered)return;if(index<quiz.length-1){index++;renderQuestion()}else{const best=Math.max(Number(localStorage.getItem('brainbiteBest')||0),score);localStorage.setItem('brainbiteBest',best);$('bestScore').textContent='Best: '+best;$('questionText').textContent=`You scored ${score} out of ${quiz.length}!`;$('options').innerHTML='<p class="muted">Keep practising to improve your result. Choose a topic above to focus on a specific skill.</p>';$('feedback').textContent='Quiz complete.';$('nextBtn').disabled=true;$('quizProgress').style.width='100%'}});
$('restartBtn').addEventListener('click',()=>{quiz=allQuestions.sort(()=>Math.random()-.5).slice(0,10);begin()});
$('bestScore').textContent='Best: '+(localStorage.getItem('brainbiteBest')||0);$('year').textContent=new Date().getFullYear();quiz=allQuestions.sort(()=>Math.random()-.5).slice(0,10);begin();
$('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');$('themeBtn').textContent=document.body.classList.contains('dark')?'☀':'☾'});
