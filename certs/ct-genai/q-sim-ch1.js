(window.ICQ = window.ICQ || {});
(window.ICQ['ct-genai'] = window.ICQ['ct-genai'] || []).push(
  { id:'s1-001', ch:1, lo:'GenAI-1.1.1', k:'K1', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each type of AI (1-4) with the description that fits it (A-D).<br>1. Symbolic AI<br>2. Classical machine learning<br>3. Deep learning<br>4. Generative AI<br>A. Produces new draft test scripts by mimicking patterns learned from its training data.<br>B. Predicts defect-prone modules from prepared historical data and manually chosen features.<br>C. Applies hand-written decision rules, for example routing defects by fixed conditions.<br>D. Learns its own features from large collections of screenshots or logs using neural networks.',
    opts:['1B, 2C, 3D, 4A','1C, 2D, 3B, 4A','1C, 2B, 3D, 4A','1C, 2B, 3A, 4D'], ans:[2],
    exp:'Symbolic AI is rule-based and represents knowledge with symbols and logical rules (C). Classical machine learning is data-driven and needs data preparation, feature selection and model training (B). Deep learning uses neural networks to learn features automatically from very large, complex datasets (D). Generative AI uses deep learning to create new content by mimicking training data (A). The other mappings swap classical machine learning with symbolic AI, deep learning with classical machine learning, or deep learning with generative AI. Syllabus 1.1.1.' },

  { id:'s1-002', ch:1, lo:'GenAI-1.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'A team trains a model on prepared historical defect data. The team selects the input features by hand and uses the model to categorize new defects. Which type of AI is this?',
    opts:['Classical machine learning','Symbolic AI with hand-written rules','Deep learning with neural networks','Generative AI for creating content'], ans:[0],
    exp:'Classical machine learning is a data-driven approach that needs data preparation, feature selection and model training, and is used for tasks such as defect categorization (Syllabus 1.1.1). Symbolic AI relies on logical rules instead of training data. Deep learning would learn the features automatically with neural networks rather than having them selected by hand. Generative AI creates new content and is not the approach described for categorizing defects.' },

  { id:'s1-003', ch:1, lo:'GenAI-1.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'A test team compares AI approaches for analyzing large sets of screenshots and logs. Which statement describes deep learning?',
    opts:['It represents knowledge as symbols and logical rules that imitate human decision-making','It depends on features that users define manually before any model can be trained','It creates new content by combining rule templates that domain experts have written','It uses neural networks to learn features automatically from very large, complex datasets'], ans:[3],
    exp:'Deep learning uses neural networks to learn features automatically from data and can find patterns in very large datasets of images, video, audio or text (Syllabus 1.1.1). The first option describes symbolic AI, the second describes classical machine learning, and the third describes a template or rule-based approach rather than a model that learns from data.' },

  { id:'s1-004', ch:1, lo:'GenAI-1.1.1', k:'K1', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which statement about the types of AI is INCORRECT?',
    opts:[
      'Symbolic AI uses a rule-based system to mimic human decision-making.',
      'Classical machine learning uses neural networks to learn features automatically from data.',
      'Deep learning can find patterns in very large and complex datasets such as images, video, audio or text.',
      'Generative AI uses deep learning techniques to create new content by mimicking patterns from its training data.'],
    ans:[1],
    exp:'The incorrect statement is the one about classical machine learning: it is a data-driven approach that requires data preparation, feature selection and model training, whereas deep learning uses neural networks to learn features automatically (Syllabus 1.1.1). The statements about symbolic AI (rule-based mimicry of human decision-making), deep learning (patterns in very large, complex datasets) and generative AI (deep learning used to create new content from learned patterns) are correct.' },

  { id:'s1-005', ch:1, lo:'GenAI-1.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What is the key advantage of using GenAI for software testing compared with other AI approaches?',
    opts:['Its outputs are deterministic, so the same prompt returns the same results each time','It learns test-specific rules that are encoded as logical symbols before deployment','Pre-trained models can be applied to test tasks without an additional training phase','Its training data is limited to the project’s own requirements, test cases and assets'], ans:[2],
    exp:'The syllabus names the key advantage as the use of pre-trained models that can be applied directly to test tasks without an additional training phase, although this brings risks (Syllabus 1.1.1). Deterministic output is wrong because LLMs are non-deterministic. Encoding rules as symbols describes symbolic AI. Training data for LLMs is very large and general, not limited to project assets.' },

  { id:'s1-006', ch:1, lo:'GenAI-1.1.1', k:'K1', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO statements about types of AI are correct?<br>Select TWO.',
    opts:['Symbolic AI learns its rules automatically from very large datasets of past tests.','Classical machine learning is data-driven and can predict software problems.','Deep learning requires users to define features manually before training starts.','Generative AI is a rule-based approach that mimics human decision-making.','Generative AI mimics training-data patterns to create new content such as code.'], ans:[1,4],
    exp:'Classical machine learning is a data-driven approach that can predict software problems, and generative AI learns and mimics patterns from its training data to create new content such as code (Syllabus 1.1.1). Symbolic AI is rule-based rather than learned from data. Deep learning learns features automatically instead of needing them defined manually. Describing generative AI as rule-based confuses it with symbolic AI.' },

  { id:'s1-007', ch:1, lo:'GenAI-1.1.2', k:'K2', type:'single', fmt:'best', tier:1, sim:true,
    q:'Which statement BEST distinguishes tokenization from embeddings in an LLM?',
    opts:['Embeddings break text into smaller units, while tokenization maps each unit to a vector','Embeddings are created during model training, while tokenization happens during inference','Embeddings generate the response, while tokenization checks it for plausibility','Tokenization breaks text into units, while embeddings represent each unit as a vector'], ans:[3],
    exp:'Tokenization splits text into tokens (characters, sub-words or words), and embeddings are numerical vectors for those tokens that encode semantic, syntactic and contextual relationships (Syllabus 1.1.2). The first option swaps the two roles. Both steps are needed when the model processes input, so assigning them to training versus inference is wrong. The model generates the response by predicting tokens; neither concept checks plausibility.' },

  { id:'s1-008', ch:1, lo:'GenAI-1.1.2', k:'K2', type:'single', fmt:'best', tier:2, sim:true,
    q:'A tester sends the same prompt to the same LLM twice and receives two different sets of test cases. Which explanation is BEST?',
    opts:['Inference is probabilistic, and hyperparameters can vary output for identical input','The context window was exceeded, so part of the first prompt was lost between the two runs','The tokenizer converted the identical prompt into different tokens on each of the two runs','The model was retrained between the two runs on the tester’s earlier prompt and its output'], ans:[0],
    exp:'LLMs are non-deterministic mainly because of the probabilistic nature of inference and hyperparameter settings, so identical input can produce different output (Syllabus 1.1.2). A context window overflow would affect long inputs, not two identical short prompts. Tokenization of identical text is consistent. Models are not retrained from a user’s prompts between runs.' },

  { id:'s1-009', ch:1, lo:'GenAI-1.1.2', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A tester pastes a very long test log into an LLM for analysis, but the answer ignores entries from the start of the log. The tester switches to a model with a larger context window. Which consequence is MOST likely?',
    opts:['The model will predict tokens deterministically, so each run gives the same analysis','The model can consider more of the log, but processing time and computation increase','The model will create embeddings for fewer tokens, so processing becomes faster','The model will stop producing statistically plausible but incorrect statements'], ans:[1],
    exp:'A larger context window lets the model consider more preceding text, which helps coherence over long inputs such as large test logs, but more tokens also increase computational complexity and processing time (Syllabus 1.1.2). Window size does not change the probabilistic nature of inference, does not reduce the number of tokens that are embedded, and does not remove plausible-but-incorrect output.' },

  { id:'s1-010', ch:1, lo:'GenAI-1.1.2', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which statement about how LLMs work is INCORRECT?',
    opts:[
      'LLMs use the transformer architecture, which learns how tokens relate to each other in context.',
      'During inference an LLM predicts the next token from the relationships it has learned in training.',
      'The transformer generates plausible text from the prompt alone, independent of training data.',
      'Small language models are compact models with fewer parameters than large language models.'],
    ans:[2],
    exp:'The transformer generates statistically plausible text based on both the training data and the prompt, and plausible is not necessarily correct (Syllabus 1.1.2); the statement that drops the training data is therefore incorrect. The other statements are accurate: transformers learn token relationships, inference predicts the next token from those learned relationships, and SLMs are compact models with fewer parameters than LLMs.' },

  { id:'s1-011', ch:1, lo:'GenAI-1.1.2', k:'K2', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which statement BEST describes a small language model (SLM)?',
    opts:['A compact model with fewer parameters, designed for lightweight and focused GenAI solutions','A model trained on the same data volume as an LLM but limited to a shorter context window','A model that converts images into embeddings before passing them to a transformer','A rule-based system that answers from a small set of symbolic knowledge entries'], ans:[0],
    exp:'SLMs are compact models with fewer parameters than LLMs, designed to give lightweight and focused GenAI solutions (Syllabus 1.1.2). Parameter count, not training data volume or context window, is the distinguishing feature. Converting images into embeddings is how vision-language models support multimodal processing, and a rule-based system with symbolic entries describes symbolic AI.' },

  { id:'s1-012', ch:1, lo:'GenAI-1.1.2', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO statements about tokens and embeddings are correct?<br>Select TWO.',
    opts:[
      'Tokens can be as small as a single character or as large as a whole word.',
      'A token’s embedding encodes its meaning but not its syntactic or contextual relationships.',
      'Tokens with similar meanings have embeddings positioned close together because they share the same characters.',
      'Embeddings are numerical vectors encoding semantic, syntactic and contextual relationships.',
      'Token count affects the processing time of an input but not the share of the context window it occupies.'],
    ans:[0,3],
    exp:'Tokens range from characters to sub-words or words, and embeddings are high-dimensional numerical vectors that encode semantic, syntactic and contextual relationships (Syllabus 1.1.2). The statement that embeddings omit syntactic and contextual relationships contradicts this. Similar meanings or contextual roles place embeddings close together, which has nothing to do with shared characters. The context window is measured in tokens, so token count determines how much of it an input occupies, in addition to affecting computational complexity and processing time.' },

  { id:'s1-013', ch:1, lo:'GenAI-1.1.3', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each LLM category (1-3) with the description that fits it (A-D). One description is not used.<br>1. Foundation LLM<br>2. Instruction-tuned LLM<br>3. Reasoning LLM<br>A. Fine-tuned on pairs of prompts and expected responses to improve task adherence and instruction following.<br>B. Trained on vast, diverse data for general purposes and usually adapted further for specific tasks.<br>C. Extends instruction-tuned models with logical inference and multi-step problem-solving abilities.<br>D. Compact model with fewer parameters offering lightweight and focused GenAI solutions.',
    opts:['1A, 2B, 3C','1B, 2A, 3C','1B, 2C, 3A','1D, 2A, 3C'], ans:[1],
    exp:'Foundation LLMs are general-purpose models trained on vast and diverse data that typically need further adaptation (B). Instruction-tuned LLMs are derived from them by fine-tuning on prompt and expected-response pairs (A). Reasoning LLMs extend instruction-tuned models with logical inference and multi-step problem-solving (C). Description D belongs to small language models. The other mappings swap foundation with instruction-tuned, instruction-tuned with reasoning, or use the SLM description. Syllabus 1.1.3.' },

  { id:'s1-014', ch:1, lo:'GenAI-1.1.3', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A tester must analyze hundreds of defect reports from three releases, combine the information across them, draw conclusions about recurring problem areas and justify where to focus further testing. Which category of LLM is MOST appropriate?',
    opts:['A foundation LLM, since it is trained on the broadest range of data','A small language model, since the task calls for a lightweight solution','An instruction-tuned LLM, since it follows prompts closely and reliably','A reasoning LLM, since the task demands multi-step synthesis and inference'], ans:[3],
    exp:'Reasoning LLMs emphasize logical inference, multi-step problem-solving and synthesis of complex information, which suits high-cognitive-load tasks such as trend analysis across many defect reports (Syllabus 1.1.3). Foundation models usually need further adaptation, SLMs are designed for focused lightweight tasks, and instruction-tuned models excel at following instructions rather than at demanding multi-step reasoning.' },

  { id:'s1-015', ch:1, lo:'GenAI-1.1.3', k:'K2', type:'single', fmt:'scenario', tier:2, sim:true,
    q:'A tester wants a single pass that turns 40 user stories into test cases, each in the team’s fixed layout of ID, steps and expected result. The task needs no complex inference. Which LLM category is MOST appropriate?',
    opts:['A reasoning LLM, because multi-step chain-of-thought is required for the template fields','A foundation LLM, because its broad pretraining makes it follow layouts reliably','An instruction-tuned LLM, because it is tuned to follow instructions closely','A small language model, because fewer parameters give stricter layout adherence'], ans:[2],
    exp:'Instruction-tuned LLMs are fine-tuned on prompt and response pairs to optimize task adherence and instruction following, so they fit straightforward, well-specified generation tasks (Syllabus 1.1.3). The selection depends on the reasoning demands of the task, which here are low, so a reasoning LLM is not needed. Foundation models typically need further adaptation, and fewer parameters do not give stricter adherence to a layout.' },

  { id:'s1-016', ch:1, lo:'GenAI-1.1.3', k:'K2', type:'single', fmt:'single', tier:1, sim:true,
    q:'In the way LLMs are developed through progressive training stages, how are instruction-tuned LLMs obtained?',
    opts:['By fine-tuning a foundation LLM on datasets that pair prompts with expected responses','By training a new model from scratch on test cases written by the project team','By further training a reasoning LLM on short prompts to reduce its inference steps','By converting a foundation LLM’s tokens into embeddings that match user instructions'], ans:[0],
    exp:'Instruction-tuned LLMs are derived from foundation models and fine-tuned on datasets that pair prompts with expected responses, improving alignment with human instructions (Syllabus 1.1.3). They are not trained from scratch on project test cases. Reasoning LLMs extend instruction-tuned models, not the other way round. Embeddings are numerical token representations, not a tuning method.' },

  { id:'s1-017', ch:1, lo:'GenAI-1.1.3', k:'K2', type:'single', fmt:'combo', tier:2, sim:true, noShuffle:true,
    q:'Which of the following statements (i-v) about LLM categories are CORRECT?<br>i. Foundation LLMs are general-purpose and typically need further adaptation for specific task requirements.<br>ii. Instruction-tuned LLMs are trained from scratch on prompt and response pairs without a foundation model.<br>iii. Reasoning LLMs extend instruction-tuned models with emphasis on multi-step problem-solving.<br>iv. Reasoning LLMs are unsuitable for software testing because instruction-tuned LLMs cover every test task.<br>v. The choice between instruction-tuned and reasoning LLMs depends on the complexity and reasoning demands of the test task.',
    opts:['i, ii and iv','ii, iii and v','i, iii and v','i, iv and v'], ans:[2],
    exp:'Statements i, iii and v follow Syllabus 1.1.3: foundation models need further adaptation, reasoning models extend instruction-tuned models with multi-step problem-solving, and the choice depends on the task’s complexity and reasoning demands. Statement ii is false because instruction-tuned LLMs are derived from foundation models by fine-tuning. Statement iv is false because both instruction-tuned and reasoning LLMs are used in software testing.' },

  { id:'s1-018', ch:1, lo:'GenAI-1.1.4', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A tester has a screenshot of a registration page and the matching user story, and wants an LLM to find differences between the described and the displayed behaviour. Which approach fits BEST?',
    opts:['Use a text-only LLM and give it the screenshot’s file name together with the user story','Use a multimodal LLM and provide the screenshot together with the user story text','Use a classical machine learning model trained on the vocabulary of the user story','Use a symbolic AI rule set that lists the expected elements of a registration page'], ans:[1],
    exp:'Multimodal LLMs process several data types, and those augmented with vision-language models can analyze screenshots together with textual descriptions such as user stories to find discrepancies between expected and actual visual elements (Syllabus 1.1.4). A text-only model cannot see the page from a file name. Classical machine learning and symbolic rules do not interpret a screenshot against a free-text story.' },

  { id:'s1-019', ch:1, lo:'GenAI-1.1.4', k:'K2', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which task BEST illustrates what a vision-language model does?',
    opts:['Predicting defect-prone modules from numeric code metrics','Translating a requirements document into another language','Generating synthetic test data tables from a database schema','Answering questions about what a GUI screenshot shows'], ans:[3],
    exp:'Vision-language models integrate visual and textual information to perform tasks such as image captioning, visual question answering and checking consistency between text and images, which includes answering questions about a screenshot (Syllabus 1.1.4). Predicting defects from metrics is classical machine learning, while translation and synthetic data generation are text-based tasks that need no visual input.' },

  { id:'s1-020', ch:1, lo:'GenAI-1.1.4', k:'K2', type:'single', fmt:'technique', tier:3, sim:true,
    q:'A defect report states that the “Pay” button is covered by the page footer on small screens. The tester has a screenshot of that page and gives a multimodal LLM both the report text and the screenshot. Which instruction BEST makes use of the multimodal capability?',
    opts:['Check whether the screenshot shows the Pay button as described and list any differences.','Summarize the report in two sentences and propose a severity and a priority for the defect.','Extract the details from the report text and convert them into a row of a defect log.','Generate boundary values for the payment amount field that is mentioned in the report.'], ans:[0],
    exp:'Vision-language capabilities allow analyzing the consistency between textual and visual input, such as a defect report and a screenshot (Syllabus 1.1.4). The correct instruction requires the model to look at the image and compare it with the text. The other three tasks (summarizing, extracting into a log row, generating boundary values) could be done from the report text alone, so they do not use the image.' },

  { id:'s1-021', ch:1, lo:'GenAI-1.1.4', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which statement about multimodal LLMs is INCORRECT?',
    opts:[
      'They extend the traditional transformer model to process data such as text, images, sound and video.',
      'Vision-language models, a superset of multimodal LLMs, integrate visual and textual information.',
      'Tokenization is adapted for each data type, for example by converting images into embeddings with vision-language models.',
      'They are trained on large, diverse datasets to learn relationships between different types of data.'],
    ans:[1],
    exp:'The incorrect statement reverses the relationship: vision-language models are a subset of multimodal LLMs, not a superset (Syllabus 1.1.4). The other statements are accurate: multimodal LLMs extend the transformer to several modalities, tokenization is adapted for each data type with images converted into embeddings by vision-language models, and training on large, diverse datasets teaches relationships between data types.' },

  { id:'s1-022', ch:1, lo:'GenAI-1.1.4', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A tester gives a multimodal LLM a GUI wireframe and a user story and asks for test cases that include the visible elements. The model returns a list of test cases. What is the MOST appropriate next step?',
    opts:['Accept the list, since the model received both the story and the wireframe image','Re-run the prompt with just the user story and keep whichever list is longest','Compare the number of output tokens with the number of input tokens to judge test coverage','Check the test cases against the wireframe and story for missed or invented elements'], ans:[3],
    exp:'LLM output is statistically plausible but not necessarily correct, so the result of a multimodal prompt must be verified against the inputs (the wireframe and the story); this is the second step of the multimodal exercise, execute the prompt and verify the actual result (Syllabus 1.1.2, 1.1.4). Receiving both inputs does not make the output correct, dropping the image removes the visual cues, and token counts say nothing about coverage.' },

  { id:'s1-023', ch:1, lo:'GenAI-1.2.1', k:'K2', type:'single', fmt:'single', tier:2, sim:true,
    q:'Which activity is an example of LLM support for test oracle generation?',
    opts:['Producing boundary-value inputs for the age field of a signup form','Suggesting a refactoring for a flaky automated UI test script','Proposing the expected outcome of a discount rule for each input','Classifying failed test runs by severity and priority per release'], ans:[2],
    exp:'Test oracle generation means helping to generate expected results, for example deriving the expected outcome of each input from the requirements (Syllabus 1.2.1). Producing boundary-value inputs is test data generation, improving a script is test automation support, and classifying failed runs by severity and priority is test result analysis.' },

  { id:'s1-024', ch:1, lo:'GenAI-1.2.1', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following are examples of key LLM capabilities for test tasks?<br>Select TWO.',
    opts:['Provisioning and configuring test environments for each release','Measuring statement coverage of the code while the regression tests are running','Generating questions to clarify ambiguous requirements with stakeholders','Running regression suites on a build server without a test tool','Creating and updating a test report as the project evolves'], ans:[2,4],
    exp:'LLMs can generate meaningful questions to clarify requirements and can create testware such as test reports and keep them updated (Syllabus 1.2.1). Provisioning environments, measuring coverage during execution and running suites on a build server are tasks for infrastructure or test tools, not LLM capabilities listed in the syllabus.' },

  { id:'s1-025', ch:1, lo:'GenAI-1.2.1', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each test situation (1-4) with the LLM capability it demonstrates (A-D).<br>1. The LLM classifies 200 failed runs by severity and priority.<br>2. The LLM lists contradictions and gaps found in a user story.<br>3. The LLM creates address records with boundary-length values.<br>4. The LLM improves an existing script and suggests suitable test techniques.<br>A. Test automation support<br>B. Test data generation<br>C. Requirements analysis and improvement<br>D. Test result analysis',
    opts:['1D, 2C, 3B, 4A','1D, 2B, 3C, 4A','1C, 2D, 3B, 4A','1D, 2C, 3A, 4B'], ans:[0],
    exp:'Classifying anomalies by severity and priority is test result analysis (D). Finding ambiguities, inconsistencies and gaps is requirements analysis (C). Setting boundary values and creating datasets is test data generation (B). Improving scripts and suggesting test techniques is test automation support (A). The other mappings swap the requirements and test data pair, the result analysis and requirements pair, or the automation and data pair. Syllabus 1.2.1.' },

  { id:'s1-026', ch:1, lo:'GenAI-1.2.1', k:'K2', type:'single', fmt:'best', tier:2, sim:true,
    q:'Before a refinement meeting, a tester asks an LLM to review a set of requirements. Which result BEST reflects the requirements analysis capability?',
    opts:['The requirement IDs sorted by estimated implementation effort and risk','Unclear terms, conflicts and questions for the product owner','Scripts that execute each requirement against the latest build','A defect report template pre-filled for each requirement'], ans:[1],
    exp:'Requirements analysis and improvement means identifying ambiguities, inconsistencies or missing information in the test basis and generating questions to clarify them with stakeholders (Syllabus 1.2.1). Sorting by effort is not a listed testing capability, generating executable scripts is test automation support, and pre-filled defect report templates are testware creation.' },

  { id:'s1-027', ch:1, lo:'GenAI-1.2.2', k:'K2', type:'single', fmt:'best', tier:1, sim:true,
    q:'Which characteristic applies to LLM-powered testing applications but NOT to a typical AI chatbot?',
    opts:['A conversational interface that is open to non-technical stakeholders','Iterative refinement of outputs through prompt chaining in a dialogue','Instant answers that help onboard new testers to testing practices','Integration of LLM capabilities via APIs into existing test frameworks'], ans:[3],
    exp:'LLM-powered testing applications integrate LLM capabilities via APIs to perform well-defined, often automated tasks and offer customization and scalability (Syllabus 1.2.2). A conversational interface open to non-technical stakeholders, prompt chaining for iterative refinement, and instant answers that support onboarding of new testers are all characteristics of AI chatbots, so none of those three separates the two models.' },

  { id:'s1-028', ch:1, lo:'GenAI-1.2.2', k:'K2', type:'single', fmt:'scenario', tier:2, sim:true,
    q:'A newly hired tester wants quick explanations of test concepts and wants to explore test ideas for a new feature step by step. Which interaction model fits BEST?',
    opts:['An AI chatbot, because it gives instant conversational answers that can be refined iteratively','An LLM-powered testing application, because it is customized to the organization’s framework','An LLM-powered testing application, because it can run unattended after every build','An AI agent, because it is designed to perform a specific testing role'], ans:[0],
    exp:'AI chatbots provide a conversational interface for fast feedback, clarification of test concepts, dynamic exploration of requirements and test cases, and onboarding new testers (Syllabus 1.2.2). LLM-powered applications suit well-defined, automated, integrated tasks, which is not the situation here. AI agents (Chapter 4) are built for specific testing roles and are not needed for ad hoc learning.' },

  { id:'s1-029', ch:1, lo:'GenAI-1.2.2', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A team wants every merged pull request to trigger the creation of draft test cases and test data inside its existing automated test framework, without anyone typing prompts. Which interaction model fits BEST?',
    opts:['An AI chatbot, because testers can refine each result with follow-up prompts','An AI chatbot, because it is accessible to non-technical team members and managers','An LLM-powered testing application, because it embeds LLM calls via APIs','An AI chatbot, because it scales across many builds with little setup effort'], ans:[2],
    exp:'LLM-powered testing applications integrate LLM capabilities via APIs to perform well-defined, often automated tasks such as test case generation or test data synthesis, and can be embedded into existing test frameworks with greater customization and scalability (Syllabus 1.2.2). Chatbots depend on a person interacting conversationally, which is useful for iterative refinement and for non-technical users but does not fit unattended, automated runs.' },

  { id:'s1-030', ch:1, lo:'GenAI-1.2.2', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which statement about ways of using GenAI in testing is INCORRECT?',
    opts:[
      'AI chatbots can help non-technical stakeholders explore requirements and potential test cases.',
      'AI chatbots integrate LLM capabilities via APIs for well-defined, often automated testing tasks.',
      'AI chatbots let testers refine their outputs iteratively by using techniques such as prompt chaining.',
      'LLM-powered testing applications let tool vendors embed GenAI into existing test frameworks.'],
    ans:[1],
    exp:'The incorrect statement swaps the subject: it is LLM-powered testing applications that integrate LLM capabilities via APIs for well-defined, often automated tasks, whereas AI chatbots offer a conversational interface (Syllabus 1.2.2). The other statements are correct: chatbots are accessible to non-technical stakeholders and support iterative refinement through prompt chaining, and applications allow organizations and tool vendors to embed GenAI into existing test frameworks.' }
);
