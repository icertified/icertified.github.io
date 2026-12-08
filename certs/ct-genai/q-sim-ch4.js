(window.ICQ = window.ICQ || {});
(window.ICQ['ct-genai'] = window.ICQ['ct-genai'] || []).push(
  { id:'s4-001', ch:4, lo:'GenAI-4.1.1', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each component of an LLM-powered test infrastructure (1-4) with its responsibility (A-D):<br>1. Front-end<br>2. Back end<br>3. Relational database<br>4. Vector database<br><br>A. Holds structured testing data, such as test cases, in tables.<br>B. Provides the interface where testers enter queries or commands.<br>C. Supports semantic retrieval of related content by means of embeddings.<br>D. Manages authentication, data retrieval, prompt preparation and the interaction with the LLM.',
    opts:['1D, 2B, 3A, 4C','1B, 2D, 3C, 4A','1B, 2D, 3A, 4C','1A, 2D, 3B, 4C'], ans:[2],
    exp:'1B, 2D, 3A, 4C is correct. Syllabus 4.1.1: the front-end is the user interface for queries and commands; the back end handles authentication, data retrieval, prompt preparation and LLM interaction; relational databases hold structured testing data such as test cases; vector databases serve semantic retrieval with embeddings. The other mappings each swap a pair: front-end and back end exchanged in the first, relational and vector databases exchanged in the second, and the front-end and relational database exchanged in the fourth.' },

  { id:'s4-002', ch:4, lo:'GenAI-4.1.1', k:'K2', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which of the following statements about the architecture of an LLM-powered test infrastructure is INCORRECT?',
    opts:[
      'The LLM may be hosted as a third-party service accessed via an API or run as a custom in-house model.',
      'The front-end handles authentication and prompt preparation before passing the request to the LLM.',
      'The back end integrates data sources such as relational databases for test cases and vector databases for semantic retrieval.',
      'The back end post-processes the raw LLM output so that responses align with the test conditions before they reach the front-end.'],
    ans:[1],
    exp:'The front-end statement is incorrect. Syllabus 4.1.1: the front-end is the user interface where testers enter queries or commands; authentication, data retrieval, prompt preparation and interaction with the LLM are back-end functions. The other three are true: the LLM can be a third-party API service or an in-house model, the back end integrates relational and vector databases, and the back end post-processes the raw output before presenting it in the front-end.' },

  { id:'s4-003', ch:4, lo:'GenAI-4.1.1', k:'K2', type:'single', fmt:'best', tier:2, sim:true,
    q:'A team’s LLM-powered test tool sometimes returns test cases as free text, although the project requires fields aligned with the agreed test conditions. The team wants to fix this without changing the LLM. Which architectural component is responsible for correcting the raw output before it is passed on to the front-end?',
    opts:['Post-processing in the back end, which adjusts the raw output to the test conditions','The front-end, which is the interface where testers enter prompts and read answers','The vector database, which stores the template fields and rewrites the raw output','The authentication component, which checks the output structure for each tester'], ans:[0],
    exp:'Syllabus 4.1.1 states that the back end enhances the LLM’s raw output through post-processing so that responses align with the test conditions before they reach the front-end. The front-end is only the interface where testers interact with the system. A vector database supports semantic retrieval with embeddings and does not rewrite generated output. Authentication verifies who is using the system, not the structure of the answers.' },

  { id:'s4-004', ch:4, lo:'GenAI-4.1.1', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following statements correctly distinguish an LLM-powered test tool from a traditional rule-based chatbot? Select TWO.',
    opts:['The test tool draws its context from a single relational database that the front-end queries directly.','The test tool derives insights dynamically from requirements, code or test results.','The test tool restricts the LLM to ad hoc conversational exchanges through a chat interface.','The test tool supports testing tasks such as analyzing requirements and generating test cases.','The test tool needs no back end because the LLM itself handles authentication and data retrieval.'], ans:[1,3],
    exp:'Syllabus 4.1.1: an LLM-powered test tool generates insights dynamically from context rather than following scripted responses, and it is designed to support software testing by processing test-related queries, analyzing requirements, generating test cases and evaluating outputs. The back end integrates multiple data sources, so a single relational database is wrong. Ad hoc conversation is the focus of a chatbot. Authentication and data retrieval are back-end functions, not tasks the LLM performs.' },

  { id:'s4-005', ch:4, lo:'GenAI-4.1.1', k:'K2', type:'single', fmt:'combo', tier:2, sim:true, noShuffle:true,
    q:'Which of the following statements (i-v) about the components of an LLM-powered test infrastructure are CORRECT?<br><br>i. The back end can authenticate users and prepare prompts before calling the LLM.<br>ii. Vector databases hold structured test case records that are queried by exact field values.<br>iii. The LLM can be hosted by a third party and accessed via an API.<br>iv. The front-end enhances the raw LLM output through post-processing to align it with test conditions.<br>v. The back end can integrate several data sources, such as relational and vector databases.',
    opts:['i, ii and v','ii, iii and iv','i, iii and v','iii, iv and v'], ans:[2],
    exp:'Statements i, iii and v are correct (Syllabus 4.1.1): the back end manages authentication and prompt preparation, the LLM can be a third-party API service, and the back end integrates multiple data sources. Statement ii is wrong because structured test case data is the role of relational databases, while vector databases support semantic retrieval with embeddings. Statement iv is wrong because post-processing of the raw output is done by the back end, not the front-end.' },

  { id:'s4-006', ch:4, lo:'GenAI-4.1.2', k:'K2', type:'single', fmt:'single', tier:2, sim:true, noShuffle:true,
    q:'A team builds a RAG-based assistant over its requirement documents. Consider the following steps:<br><br>i. Encode the tester’s query into an embedding.<br>ii. Break the documents into smaller chunks.<br>iii. Pass the retrieved chunks and the query to the LLM to generate the response.<br>iv. Clean the chunks and encode them into embeddings stored in a vector database.<br>v. Retrieve the chunks that are most similar to the query embedding.<br><br>Which sequence puts these steps in the correct order?',
    opts:['iv, ii, i, v, iii','ii, iv, i, v, iii','ii, iv, v, i, iii','ii, iv, i, iii, v'], ans:[1],
    exp:'ii, iv, i, v, iii is correct (Syllabus 4.1.2). Preprocessing comes first: documents are chunked, then cleaned and encoded into embeddings stored in a vector database. At run time the query is encoded, similar chunks are retrieved, and the retrieved information is fed to the LLM for generation. The first sequence encodes before chunking. The third retrieves before the query exists as an embedding. The fourth generates before the relevant chunks are retrieved.' },

  { id:'s4-007', ch:4, lo:'GenAI-4.1.2', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each stage of a RAG system (1-4) with its purpose (A-D):<br>1. Chunking<br>2. Embedding<br>3. Retrieval<br>4. Generation<br><br>A. Keeps the passages focused and compatible with the model’s context window.<br>B. Turns passages into vectors so that their similarity can be compared.<br>C. Selects the passages that are semantically closest to the user query.<br>D. Produces an answer that combines the model’s knowledge with the retrieved passages.',
    opts:['1B, 2A, 3C, 4D','1A, 2B, 3D, 4C','1A, 2C, 3B, 4D','1A, 2B, 3C, 4D'], ans:[3],
    exp:'1A, 2B, 3C, 4D is correct (Syllabus 4.1.2): chunking produces smaller pieces for focused retrieval and context-window compatibility; embedding encodes chunks as high-dimensional vectors that allow similarity-based retrieval; retrieval selects chunks by semantic similarity; generation lets the LLM combine its existing knowledge with the retrieved data. Each distractor mapping swaps two stages: chunking with embedding, retrieval with generation, or embedding with retrieval.' },

  { id:'s4-008', ch:4, lo:'GenAI-4.1.2', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'Test analysts use a hosted LLM to derive test conditions from requirements kept in a wiki. The wiki holds thousands of pages, far more than fit into a prompt, and the requirements are revised several times per sprint; answers must reflect the current wording. The team has no training infrastructure. Which approach is MOST appropriate?',
    opts:[
      'Fine-tune the model on the wiki pages following a revision so that it learns the new wording',
      'Add three worked examples of requirement-to-test-condition derivation to the prompt',
      'Deploy an LLM-powered agent that reasons about the requirements without retrieved context',
      'Encode the wiki pages as embeddings and retrieve matching chunks as context for each query'],
    ans:[3],
    exp:'RAG fits (Syllabus 4.1.2): it retrieves the relevant, current chunks of enterprise data in real time and feeds them to the LLM, so test analysis aligns with the latest requirements without model training and without exceeding the context window. Repeated fine-tuning (4.2.1) is costly, needs compute the team lacks and would lag behind the revisions. Few-shot examples (2.1.2) show how to derive conditions but contain none of the current requirement text. An agent without retrieved context has the same gap, because tool use alone does not supply the requirements.' },

  { id:'s4-009', ch:4, lo:'GenAI-4.1.2', k:'K2', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which of the following statements about Retrieval-Augmented Generation (RAG) is INCORRECT?',
    opts:[
      'In the generation step, the LLM combines its existing knowledge with the newly retrieved information.',
      'Pre-trained models encode the chunks into embeddings, which can be stored in vector databases.',
      'Retrieval is typically based on the semantic similarity between the prompt embedding and the chunk embeddings.',
      'In the generation step, the retrieved information is used to further train the LLM.'],
    ans:[3],
    exp:'The last statement is incorrect. In RAG the retrieved information is fed to the LLM as context to produce a grounded response; the model itself is not trained further. Further training on a targeted dataset is fine-tuning (Syllabus 4.2.1). The other statements match Syllabus 4.1.2: generation combines existing knowledge with retrieved data, pre-trained models encode chunks into embeddings stored in vector databases, and retrieval relies on semantic similarity of embeddings.' },

  { id:'s4-010', ch:4, lo:'GenAI-4.1.2', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following statements about RAG in LLM-powered test infrastructure are correct? Select TWO.',
    opts:['Documents are split into chunks, which supports focused retrieval and fits the context window.','Embeddings are produced by retraining the LLM whenever a requirement document or a test result changes.','RAG lets the infrastructure use enterprise sources such as documentation in real time.','The user query is matched to the chunks by exact keyword equality in a relational database table.','Complete documents are passed to the LLM unchanged, so that chunking and embedding can be skipped.'], ans:[0,2],
    exp:'Syllabus 4.1.2: the statement about chunking and the statement about enterprise data sources are correct. Chunking documents, for example into 256-512 tokens, supports focused retrieval and compatibility with the context window, and RAG gives the infrastructure access to enterprise data sources such as documentation, so test analysis and design can align with the latest specifications. Embeddings come from pre-trained encoding models, not from retraining the LLM. Retrieval is based on semantic similarity of embeddings, not exact keyword equality. Passing whole documents unchanged ignores the context window limits that chunking addresses.' },

  { id:'s4-011', ch:4, lo:'GenAI-4.1.3', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'Each night, 300 automated UI tests run in the CI pipeline. The team wants a solution that reads the failure logs, compares them with open defect tickets, links known issues and raises tickets in the tracker for new failures. A tester reviews the raised tickets each morning. Which approach is MOST appropriate?',
    opts:['A semi-autonomous LLM-powered agent that uses tools for the CI system and the defect tracker','A RAG pipeline that retrieves similar past failure logs and shows them to the tester in a chat window','A fine-tuned SLM trained on past failure logs to classify each new failure by its root cause','A structured prompt that testers fill with the logs and the ticket list each morning'], ans:[0],
    exp:'The task requires acting on external systems, which an LLM-powered agent does by invoking predefined tools (Syllabus 4.1.3); the morning review matches the semi-autonomous mode with periodic human oversight. RAG only supplies retrieved context to generation and cannot raise tickets. A fine-tuned SLM could classify failures but cannot act on the CI system or the tracker. A manually filled prompt keeps the process in a chatbot style and does not automate the repetitive steps.' },

  { id:'s4-012', ch:4, lo:'GenAI-4.1.3', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'A team uses an LLM-powered agent to execute tests and report results for a regulated product. Which TWO measures address the risk of hallucinations and reasoning errors in the agent’s results? Select TWO.',
    opts:['Add further tools so that the agent can act on more external systems.','Implement automated verification procedures for the agent’s results.','Raise the level of autonomy so that the agent corrects itself through feedback loops.','Use semi-autonomous agents with periodic human oversight for the critical tasks.','Split the task across several agents and accept the combined output as final.'], ans:[1,3],
    exp:'Syllabus 4.1.3 names two mitigations for the reliability risks of agents: implementing automated verification procedures for the agents’ results and using semi-autonomous agents, with periodic human oversight, for critical tasks. More tools widen what the agent can do but do not check its results. A higher level of autonomy reduces human intervention and therefore oversight. Several agents may coordinate through orchestration, yet accepting their output unchecked leaves the same risks.' },

  { id:'s4-013', ch:4, lo:'GenAI-4.1.3', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each concept related to LLM-powered agents (1-4) with its description (A-D):<br>1. Tool<br>2. Semi-autonomous agent<br>3. Multi-agent architecture<br>4. Orchestration<br><br>A. A predefined function that an agent can invoke to act on an external system.<br>B. An agent that performs tasks while its output is periodically overseen by a human.<br>C. A system design made up of several agents, each with a specialized role.<br>D. The coordination and communication that lets those agents solve a task jointly.',
    opts:['1A, 2C, 3B, 4D','1A, 2B, 3C, 4D','1B, 2A, 3C, 4D','1A, 2B, 3D, 4C'], ans:[1],
    exp:'1A, 2B, 3C, 4D is correct (Syllabus 4.1.3): tools are the predefined functions agents invoke to interact with external systems; semi-autonomous agents work with periodic human oversight; multi-agent architectures are collaborative systems of agents with specialized roles; the coordinated effort among them is called orchestration. The other mappings swap pairs: a tool with the oversight mode, the semi-autonomous mode with the multi-agent design, or the architecture with the coordination effort.' },

  { id:'s4-014', ch:4, lo:'GenAI-4.1.3', k:'K2', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which of the following statements about LLM-powered agents in test automation is INCORRECT?',
    opts:[
      'Agents can invoke predefined functions, called tools, to interact with and manipulate external systems.',
      'Orchestration is the coordinated effort of several agents with specialized roles to solve complex problems.',
      'Agent-based assistants can support activities from test analysis to test reporting in a semi-autonomous manner.',
      'Autonomous agents perform tasks with periodic human oversight to ensure that the output meets user-defined goals.'],
    ans:[3],
    exp:'The last statement is incorrect because it swaps the autonomy levels: semi-autonomous agents work with periodic human oversight, whereas autonomous agents operate independently with minimal human intervention (Syllabus 4.1.3). The other statements are true: agents act by invoking tools, orchestration is the coordination of several agents with specialized roles, and AI assistants can cover the test lifecycle from analysis to reporting semi-autonomously.' },

  { id:'s4-015', ch:4, lo:'GenAI-4.1.3', k:'K2', type:'single', fmt:'combo', tier:2, sim:true, noShuffle:true,
    q:'Which of the following statements (i-v) about LLM-powered agents are CORRECT?<br><br>i. An agent can act by invoking tools, whereas a chatbot focuses on question-response interaction.<br>ii. Autonomous agents work with minimal human intervention, while semi-autonomous agents are periodically overseen.<br>iii. Orchestration is the coordinated effort of several agents that all share the same role to solve a complex problem.<br>iv. Agent-based automation moves test automation from script-based execution towards goal-driven execution.<br>v. Autonomous agents rather than semi-autonomous agents are recommended for critical tasks to mitigate incorrect results.',
    opts:[
      'i, iii and iv',
      'ii, iii and v',
      'i, iv and v',
      'i, ii and iv'],
    ans:[3],
    exp:'Statements i, ii and iv are correct (Syllabus 4.1.3): agents act through tools unlike chatbots; autonomy ranges from minimal human intervention to periodic oversight; agent-based automation shifts test automation from script-based to goal-driven execution. Statement iii is wrong because orchestration coordinates several agents with specialized roles, not identical roles. Statement v is wrong because the syllabus recommends semi-autonomous agents, or automated verification of results, for critical tasks to mitigate hallucinations, reasoning errors and biases.' },

  { id:'s4-016', ch:4, lo:'GenAI-4.2.1', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A company owns 4,000 approved pairs of user stories and test cases written in its own template and in a vocabulary unique to the company. The prompts of its test generation tool must stay short, because the tool runs thousands of times per day. The aim is to adapt the model itself so that it writes test cases in this format and vocabulary by default. The pairs change rarely and the team has training capacity. Which approach is MOST appropriate?',
    opts:[
      'Index the pairs in a vector database and retrieve similar ones as context at run time',
      'Include a handful of example pairs in each prompt as demonstration',
      'Fine-tune a language model on the approved pairs',
      'Build a multi-agent system with one agent per section of the template'],
    ans:[2],
    exp:'Fine-tuning fits (Syllabus 4.2.1): further training on the organization’s user stories and corresponding test cases aligns the model with its output format, test process and terminology, and the stable, abundant data and training capacity support it. Retrieving similar pairs (RAG, 4.1.2) supplies context per request but leaves the model unchanged and lengthens every input. Examples in each prompt (few-shot, 2.1.2) also leave the model unchanged and make every prompt long. A multi-agent system adds orchestration without teaching the model the company’s vocabulary.' },

  { id:'s4-017', ch:4, lo:'GenAI-4.2.1', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A test team needs one narrowly defined capability: turning log excerpts into short defect summaries in a fixed style. The model must run on local servers with a small hardware budget, and labelled summaries from past projects are available. Which approach is MOST appropriate?',
    opts:['Fine-tune a large LLM on the summaries using a cluster of rented GPUs','Fine-tune a Small Language Model on the labelled summaries','Call a hosted general-purpose LLM with a zero-shot prompt for each excerpt','Use a multi-agent system in which one agent writes and another reviews the summaries'], ans:[1],
    exp:'Syllabus 4.2.1: fine-tuning can be applied to SLMs, which are less resource intensive, and can reach higher performance on specific tasks without the computational overhead of LLMs; labelled past summaries are suitable training data. Fine-tuning a large LLM conflicts with the small hardware budget. A hosted LLM conflicts with the requirement to run locally. A writer-reviewer agent pair adds coordination but does not adapt any model to the fixed style.' },

  { id:'s4-018', ch:4, lo:'GenAI-4.2.1', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A team fine-tuned a model on its user stories last quarter. Now the product owner publishes release notes and changed acceptance criteria every few days, and generated test cases must reflect them immediately. Which approach is MOST appropriate for this need?',
    opts:['Re-run the fine-tuning after each publication so that the new content enters the model’s parameters','Retrieve the current release notes and criteria from a vector database as context at generation time','Replace the fine-tuned model with an autonomous agent that decides which tests are needed next','Reuse a longer system prompt that describes the general behaviour and the domain of the product'], ans:[1],
    exp:'Fine-tuning (Syllabus 4.2.1) changes the model through further training on a targeted dataset; it demands high-quality data and significant computational resources, so repeating it every few days is impractical. RAG (4.1.2) retrieves current enterprise data in real time and feeds it as context, which suits frequently changing content. An autonomous agent still needs access to the changing documents. A fixed system prompt describing general behaviour cannot carry the new release-specific details.' },

  { id:'s4-019', ch:4, lo:'GenAI-4.2.1', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each challenge of fine-tuning a GenAI model for software testing (1-4) with its description (A-D):<br>1. Overfitting<br>2. Opacity<br>3. Training data quality<br>4. Computational resources<br><br>A. Poorly chosen task-specific datasets lead to biased or inaccurate results.<br>B. The lack of transparency in how outputs are produced complicates debugging and validation.<br>C. The model becomes too specialized and performs worse on new, unseen data.<br>D. The training process needs significant processing capacity, especially for LLMs.',
    opts:['1B, 2C, 3A, 4D','1C, 2B, 3D, 4A','1C, 2B, 3A, 4D','1A, 2B, 3C, 4D'], ans:[2],
    exp:'1C, 2B, 3A, 4D is correct (Syllabus 4.2.1): overfitting means the model becomes too specialized to its training data and loses generalization; opacity is the lack of transparency in the model’s reasoning, which complicates debugging and validation; high-quality task-specific datasets are needed to avoid biased or inaccurate results; fine-tuning LLMs requires significant computational resources. The other mappings swap two challenges, such as overfitting with opacity, or data quality with resources.' },

  { id:'s4-020', ch:4, lo:'GenAI-4.2.1', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'During a two-week pilot, a tester needs consistently formatted test cases for one new feature. Only three approved example test cases exist, no training infrastructure is available, and the format may still change after the pilot. Which approach is MOST appropriate?',
    opts:['Fine-tune a model on the three approved examples so that the format is locked in','Build a RAG pipeline that stores embeddings of the three examples in a vector database','Set up an LLM-powered agent that learns the preferred format through adaptive feedback loops','Use the three examples in a few-shot prompt and adapt it as the format changes'], ans:[3],
    exp:'A few-shot structured prompt is the lightest fit: it guides the format through examples, needs no infrastructure and can be edited when the format changes. Fine-tuning (Syllabus 4.2.1) needs a high-quality task-specific dataset and computational resources, and three examples would risk overfitting. A RAG pipeline (4.1.2) is meant for retrieving from large document sets, which three examples are not. An agent (4.1.3) adds tool-based autonomy that the task does not call for.' },

  { id:'s4-021', ch:4, lo:'GenAI-4.2.2', k:'K2', type:'single', fmt:'best', tier:1, sim:true,
    q:'Which of the following BEST describes LLMOps (Large Language Model Operations)?',
    opts:['The further training of a pre-trained model on a targeted dataset to learn domain-specific nuances and terminology','The retrieval of semantically similar chunks from a vector database and their use as context at inference time','The practices, tools and processes for developing, deploying and maintaining LLMs in production environments','The delegation of defined test tasks to a model that invokes tools with limited human involvement'], ans:[2],
    exp:'Syllabus 4.2.2 defines LLMOps as the set of practices, tools and processes that streamline the development, deployment and maintenance of LLMs in production environments. The first option describes fine-tuning (4.2.1), the second describes the retrieval step of RAG (4.1.2), and the fourth describes LLM-powered agents (4.1.3). Each is a technology that LLMOps decisions may incorporate, but none of them is the operational discipline itself.' },

  { id:'s4-022', ch:4, lo:'GenAI-4.2.2', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'An insurer’s test department wants LLM support for requirements analysis. Requirements and test data are highly confidential, and management wants the strongest control over privacy and security, even if this means planning compute, storage and staff training. Which LLMOps approach is MOST appropriate?',
    opts:['Use an LLM-as-a-Service AI chatbot covered by vendor assurances','Buy a test tool with generative AI capabilities and rely on its provider’s assurances','Develop a generative AI test tool in-house on the organization’s own LLM infrastructure','Let each team subscribe to the public chatbot that suits its tasks best'], ans:[2],
    exp:'Syllabus 4.2.2: in-house development emphasizes comprehensive control of data privacy and security risks, with careful planning of computational resources, data storage and staff training, plus processes to validate and maintain GenAI developments. A chatbot service and a vendor test tool both depend on external assurances, so control is lower. Letting teams choose their own public chatbots is uncontrolled use, which creates exactly the privacy and security exposure management wants to avoid.' },

  { id:'s4-023', ch:4, lo:'GenAI-4.2.2', k:'K2', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which of the following statements about LLMOps approaches for software testing is INCORRECT?',
    opts:[
      'With in-house development, the data security and performance assurances of a tool provider must be evaluated.',
      'With an AI chatbot, data privacy and security risks and cost are the primary considerations.',
      'With a test tool offering GenAI capabilities, the provider’s data security and performance assurances must be evaluated.',
      'In-house development calls for planning computational resources, data storage and staff training.'],
    ans:[0],
    exp:'The first statement is incorrect: evaluating the data security and performance assurances of a tool provider applies to a test tool with GenAI capabilities, which is exactly what the third statement says; in-house development has no external tool provider and instead requires the organization to plan resources and validate its own developments (Syllabus 4.2.2). The other statements are true: chatbots raise privacy, security and cost considerations, and in-house development needs resource and staff planning.' },

  { id:'s4-024', ch:4, lo:'GenAI-4.2.2', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following statements about deploying generative AI in test processes are correct? Select TWO.',
    opts:[
      'An organization may use a chatbot for some test tasks while developing custom tools for others.',
      'With an LLM-as-a-Service chatbot, the organization has to assess its internal capabilities rather than vendor assurances.',
      'The approaches can incorporate additional technologies such as RAG and fine-tuning of LLMs or SLMs.',
      'A test tool with GenAI capabilities typically replaces existing test processes and therefore needs a thorough cost-benefit analysis.',
      'In-house development requires the organization to evaluate the data security assurances offered by the tool provider.'],
    ans:[0,2],
    exp:'Syllabus 4.2.2: the approaches are not mutually exclusive, so a chatbot for some tasks and custom tools for others is correct, and they can incorporate technologies such as RAG and fine-tuning. For a chatbot using LLM-as-a-Service, a rigorous assessment of vendor assurances is critical, while assessing internal capabilities applies to in-house infrastructure. GenAI test tools typically complement existing processes rather than replace them. In-house development requires its own validation and maintenance processes, not evaluation of a tool provider’s assurances.' },

  { id:'s4-025', ch:4, lo:'GenAI-4.2.2', k:'K2', type:'single', fmt:'best', tier:1, sim:true,
    q:'According to the syllabus, which consideration is named ONLY for the in-house development of a generative AI test tool, and not for the use of an AI chatbot or of a vendor test tool?',
    opts:['Weighing the cost of an LLM-as-a-Service platform','Assessing the data security assurances given by a vendor','Performing a cost-benefit analysis for a tool that complements existing processes','Planning computational resources, data storage and staff training'], ans:[3],
    exp:'Syllabus 4.2.2: in-house development requires careful planning of AI resource utilization such as computational resources, data storage and staff training, together with expertise in deploying an LLM-powered infrastructure. The cost of an LLM-as-a-Service platform is a chatbot consideration. Assessing vendor assurances applies to chatbot services and vendor test tools, not to a tool the organization builds itself. A cost-benefit analysis for a tool that complements existing processes is named for test tools with GenAI capabilities.' }
);
