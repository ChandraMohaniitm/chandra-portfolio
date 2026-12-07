export const categories = ['Gen AI', 'Data Science', 'Data Analytics', 'Full Stack'] as const;
export type Project = { id:string; title:string; category:string; description:string; tech_stack:string[]; thumbnail_url:string|null;live_url:string|null;github_url:string|null;report_url:string|null;created_at:string };
export const starterProjects:Project[] = [
 {id:'seed-mcq', title:'Smart MCQ Solver',category:'Data Science',description:'Built an NLP and deep learning pipeline ranking the top 3 of five MCQ answers. Tested BERT, BiLSTM and Logistic Regression. Achieved a 0.765 public leaderboard score and ranked 53rd among 2,000 participants.',tech_stack:['Python','PyTorch','BERT','NLP','Scikit-learn','RAG','Hugging Face'],thumbnail_url:null,live_url:null,github_url:null,report_url:null,created_at:'2026-09-01'},
 {id:'seed-currency',title:'Realtime Currency Converter Agent',category:'Gen AI',description:'Built an AI agent that selects and executes tools to retrieve live exchange rates and answer currency conversion requests.',tech_stack:['Python','LangChain','FastAPI','OpenRouter','REST APIs'],thumbnail_url:null,live_url:null,github_url:null,report_url:null,created_at:'2026-10-01'},
 {id:'seed-supply',title:'Supply Chain Management',category:'Data Analytics',description:'Analyzed shipping modes, supplier performance, and inventory allocations across Delhi, Kolkata, Mumbai and Chennai. Reported 12% lower shipping costs, 15% fewer defects and 10% fewer stockouts.',tech_stack:['Data Analytics','Supply Chain','Optimization','Business Insights'],thumbnail_url:null,live_url:null,github_url:null,report_url:null,created_at:'2026-06-01'}
];
export const skills = {Languages:['Python','Java','SQL','HTML','CSS','JavaScript'], 'AI & Data Science':['NLP','Deep Learning','Hugging Face','RAG','LLMs','Agentic AI','Feature Engineering','Statistical Analysis'],Frameworks:['React.js','LangChain','LangSmith','PyTorch','Scikit-learn','Flask','FastAPI','SQLAlchemy','Gradio','Pandas','Seaborn'],Databases:['PostgreSQL','MongoDB'],Tools:['Codex','Cursor','Excel','Power BI','PowerPoint']};
export const experiences = [
 {role:'WebOps',company:'SAHARA – The Social Welfare Society, IIT Madras',period:'Nov 2026 – Present',place:'Chennai, Tamil Nadu',details:['Maintained the society website, updating content, events and team details.','Handled hosting, deployment and form data collection; fixed issues across devices.']},
 {role:'Product Developer',company:'Origin Foundation',period:'Jul 2026 – Aug 2026',place:'',details:['Improved live product functionality and customer experience based on user requirements.']},
 {role:'Tech Intern',company:'Origin Foundation',period:'Jan 2026 – Jul 2026',place:'Remote',details:['Developed AI chatbots with reasoning and image generation capabilities to improve customer interaction.']},
 {role:'Full Stack Developer · Freelance',company:'Excellent Coaching',period:'Nov 2025 – Jan 2026',place:'',details:['Worked on full-stack website development and responsive user interfaces.']},
 {role:'Teacher Assistant',company:"Let's Learn",period:'Sep 2025 – Dec 2025',place:'',details:['Taught programming concepts and resolved coding doubts with practical explanations.','Guided assignments, quizzes and problem-solving exercises.']},
 {role:'Research Intern',company:'Business.io – The Business Analytics Club of IIT Madras BS',period:'Jan 2025 – Jun 2025',place:'',details:['Researched EV charging infrastructure, financing models and networks across Europe and North America.','Presented data-driven insights relevant to Hero MotoCorp’s global EV expansion strategy.']},
 {role:'Teacher',company:'TeacherOn.com',period:'Aug 2022 – Jan 2025',place:'Remote',details:['Provided remote tutoring and student support.']}
];
export const achievements = [
 {name:'Kaggle Smart MCQ Solver Challenge',kind:'Achievement',detail:'Rank 53 / 2,000 participants · Top 2.65%'},
 {name:'Agentic AI Foundation',kind:'Course',detail:'Oracle · Course completed'},
 {name:'Advanced Certificate in Data Science',kind:'Certificate',detail:'IIT Madras'},
 {name:'Fundamentals of Gen AI/ML',kind:'Certificate',detail:'IIT Madras'}
];
export const links={linkedin:'https://www.linkedin.com/in/chandra-mishra',github:'https://github.com/ChandraMohaniitm',huggingface:'https://huggingface.co/chandramohaniitm',kaggle:'https://www.kaggle.com/code/chandra24208',email:'mailto:chandrapnm1@gmail.com'};
