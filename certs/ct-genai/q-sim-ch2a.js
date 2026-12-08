(window.ICQ = window.ICQ || {});
(window.ICQ['ct-genai'] = window.ICQ['ct-genai'] || []).push(
  { id:'s2a-001', ch:2, lo:'GenAI-2.1.1', k:'K2', type:'single', fmt:'single', tier:1, sim:true,
    q:'A tester is reviewing a structured prompt for generating test cases. One line of the prompt reads: “Use only the fields named in the acceptance criteria and do not use data taken from production systems.”<br>In which component of the six-part prompt structure would this line MOST LIKELY appear?',
    opts:['Context', 'Instruction', 'Constraints', 'Input data'], ans:[2],
    exp:'The line restricts how the task is carried out (which fields to use, which data to avoid), which is the purpose of the Constraints component (Syllabus 2.1.1). Context would describe the test object and background rather than restrictions. Instruction states the task to be performed, not the limits on it. Input data would contain the material to work on, such as the acceptance criteria themselves, not rules about how to use it.' },

  { id:'s2a-002', ch:2, lo:'GenAI-2.1.1', k:'K2', type:'single', fmt:'single', tier:1, sim:true,
    q:'A structured prompt for a stock-management service contains this passage: “def reorder_qty(stock, minimum, batch): return batch if stock < minimum else 0”. The tester wants the LLM to derive boundary-value test cases for this function.<br>In which component of the six-part prompt structure would this passage MOST LIKELY appear?',
    opts:[
      'Context',
      'Constraints',
      'Output format',
      'Input data'],
    ans:[3],
    exp:'The pasted code is the artefact the LLM has to work on, and the syllabus lists code among the examples of Input data: information needed to perform the task (Syllabus 2.1.1). Context describes background such as the test object and the functionality, not the material to be processed. Constraints would restrict how the instruction is applied, for example which boundaries to cover. Output format would specify the structure of the response, not supply an artefact.' },

  { id:'s2a-003', ch:2, lo:'GenAI-2.1.1', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each component of a structured prompt (1-4) with its description (A-D).<br><br>1. Role<br>2. Constraints<br>3. Input data<br>4. Output format<br><br>A. The expected format, structure or characteristics of the response<br>B. The perspective or persona the model should take when answering<br>C. The restrictions that determine how the instructions are applied to the input<br>D. The material needed to perform the task, such as user stories or code',
    opts:['1A, 2C, 3D, 4B', '1B, 2C, 3D, 4A', '1B, 2D, 3C, 4A', '1C, 2B, 3D, 4A'], ans:[1],
    exp:'Role defines the perspective or persona (B), Constraints specify how instructions are applied to the input data (C), Input data is the information needed to do the task, such as user stories or code (D), and Output format denotes the expected format, structure or characteristics of the response (A) (Syllabus 2.1.1). The other mappings swap two components: Role and Output format are exchanged in one, Constraints and Input data in another, and Role and Constraints in the third.' },

  { id:'s2a-004', ch:2, lo:'GenAI-2.1.1', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about the components of a structured prompt for software testing is INCORRECT?',
    opts:['Constraints define the expected structure of the response, such as a table with named columns.', 'Role helps the LLM to adopt an appropriate tone or approach, such as that of a test manager.', 'Context gives background information that helps the LLM to determine the test conditions.', 'Input data can include items such as screenshots, code or existing test cases.'], ans:[0],
    exp:'The statement about Constraints is incorrect: the expected format, structure or characteristics of the response belong to the Output format component, while Constraints restrict how instructions are applied to the input data (Syllabus 2.1.1). The other three statements are true: Role sets the perspective and tone, Context supplies test object and functionality background, and Input data may be screenshots, code or existing test cases.' },

  { id:'s2a-005', ch:2, lo:'GenAI-2.1.1', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A tester uses a prompt with Role, Context, Instruction, Input data and Output format. The generated test cases for a loan-application form are well structured, but several of them use real customer records and go beyond the form described in the user story.<br>Which additional component would BEST address this problem?',
    opts:['Role, naming a senior test analyst as the persona', 'Context, describing the loan product and its release', 'Constraints, restricting the data and scope to be used', 'Instruction, rewording the task description'], ans:[2],
    exp:'The problem is about limits on how the task is performed (which data to use and how far to go), so a Constraints component is the missing part (Syllabus 2.1.1). A different Role would change perspective and tone but not restrict data or scope. More Context would describe the test object but would not forbid anything. Rewording the Instruction clarifies the task but does not specify restrictions on its application.' },

  { id:'s2a-006', ch:2, lo:'GenAI-2.1.2', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each prompting technique (1-4) with its description (A-D).<br><br>1. Zero-shot prompting<br>2. Few-shot prompting<br>3. Prompt chaining<br>4. Meta prompting<br><br>A. A task is split into a series of prompts, and each result is checked before the next step<br>B. The LLM generates or refines prompts that the tester then evaluates<br>C. No example is given, so the model relies on its pre-existing knowledge<br>D. More than one example of the expected result is provided in the prompt',
    opts:['1C, 2D, 3A, 4B', '1D, 2C, 3A, 4B', '1C, 2D, 3B, 4A', '1C, 2A, 3D, 4B'], ans:[0],
    exp:'Zero-shot prompting provides no example (C), few-shot prompting provides more than one example (D), prompt chaining breaks a task into steps with checking in between (A), and meta prompting uses the LLM to generate or refine prompts (B) (Syllabus 2.1.2). The distractor mappings swap pairs: zero-shot with few-shot, chaining with meta prompting, or few-shot with chaining.' },

  { id:'s2a-007', ch:2, lo:'GenAI-2.1.2', k:'K2', type:'single', fmt:'combo', tier:2, sim:true, noShuffle:false,
    q:'Which of the following statements (i-v) about core prompting techniques for software testing are CORRECT?<br><br>i. Prompt chaining allows intermediate results to be checked and refined before the next prompt is sent.<br>ii. One-shot prompting provides a single example that demonstrates the expected result for a given input.<br>iii. Zero-shot prompting supplies several examples so that the model can generalize the required behavior.<br>iv. Meta prompting lets the LLM help to create or refine a prompt, reducing manual effort.<br>v. Few-shot prompting divides a complex task into subtasks that are handled by separate prompts.',
    opts:['i, iii and v', 'ii, iii and iv', 'i, ii and iv', 'ii, iv and v'], ans:[2],
    exp:'Statements i, ii and iv are correct (Syllabus 2.1.2): chaining checks intermediate outputs, one-shot gives one example, and meta prompting uses the LLM to generate or refine prompts. Statement iii is wrong because zero-shot prompting contains no example at all. Statement v describes prompt chaining, not few-shot prompting, which gives examples within the prompt. Every distractor combination includes iii or v.' },

  { id:'s2a-008', ch:2, lo:'GenAI-2.1.2', k:'K2', type:'single', fmt:'scenario', tier:2, sim:true,
    q:'A tester does not know how to write an effective prompt for generating boundary-value tests for a discount rule. The tester asks the LLM to propose a suitable prompt for this task, reviews the proposal, asks for improvements, and repeats this a few times before using the final version.<br>Which prompting technique is the tester applying?',
    opts:['Few-shot prompting', 'Zero-shot prompting', 'Prompt chaining', 'Meta prompting'], ans:[3],
    exp:'The LLM is used to generate and refine the prompt itself, and the tester evaluates each proposal in an iterative cycle, which is meta prompting (Syllabus 2.1.2). Few-shot prompting would put examples of the expected result into the prompt. Zero-shot prompting is a prompt without examples and involves no prompt refinement by the LLM. Prompt chaining splits the test task itself into steps whose results are checked; here the object being refined is the prompt, not subtask outputs.' },

  { id:'s2a-009', ch:2, lo:'GenAI-2.1.2', k:'K2', type:'single', fmt:'best', tier:2, sim:true,
    q:'A test team needs LLM-generated test cases that follow its in-house layout. The team has several finished test cases that show this layout.<br>Which technique is BEST suited, and why?',
    opts:[
      'Prompt chaining, because each generated test case can be checked before the next one is produced',
      'Few-shot prompting, because the finished test cases show the required layout and keep results consistent',
      'Meta prompting, because the LLM can generate a prompt that describes the layout of the team',
      'Zero-shot prompting, because a clear written instruction describing the layout keeps the prompt short'],
    ans:[1],
    exp:'Few-shot prompting provides examples as a clear reference so that results are consistent and in line with expectations, which suits a layout the team can already show with finished test cases (Syllabus 2.1.2). Prompt chaining decomposes a complex task into steps and does not convey a layout. Meta prompting has the LLM generate or refine prompts but does not supply the layout itself. Zero-shot prompting relies on instruction and pre-existing knowledge, so a verbal description of an in-house layout is less reliable than examples.' },

  { id:'s2a-010', ch:2, lo:'GenAI-2.1.2', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following statements describe characteristics of prompt chaining? Select TWO.',
    opts:['The LLM produces and refines its own prompts in an iterative cycle.', 'Each step’s result is checked, manually or automatically, before the next step.', 'Several examples of the desired output are placed in a single prompt to guide the model.', 'It is mainly suited to simple one-step tasks that cannot be divided into subtasks.', 'It is useful for complicated tasks that require decomposition into subtasks.'], ans:[1,4],
    exp:'Prompt chaining breaks a task into a series of prompts, checks and refines each intermediate result before proceeding, and is particularly useful for complicated tasks that need decomposition (Syllabus 2.1.2). Having the LLM produce and refine its own prompts describes meta prompting. Placing several examples in one prompt describes few-shot prompting. Chaining is not meant for simple tasks that cannot be divided; its value comes from decomposition.' },

  { id:'s2a-011', ch:2, lo:'GenAI-2.1.3', k:'K2', type:'single', fmt:'best', tier:1, sim:true,
    q:'Which of the following BEST describes the difference between a system prompt and a user prompt?',
    opts:['The system prompt sets rules for the whole conversation, while the user prompt carries the request of each interaction.', 'The system prompt carries the request of each interaction, while the user prompt sets rules for the whole conversation.', 'The system prompt is written by the chatbot user, while the user prompt is written by the tool developer.', 'The system prompt changes with each response, while the user prompt stays constant during the session.'], ans:[0],
    exp:'The system prompt, typically defined by a developer or tester, sets the behavior and rules for the entire conversation, while the user prompt is the actual question or task of the chatbot user and changes with each interaction (Syllabus 2.1.3). The second option swaps the two roles. The third swaps who normally writes each prompt. The fourth swaps which one stays constant; it is the system prompt that remains constant during the session.' },

  { id:'s2a-012', ch:2, lo:'GenAI-2.1.3', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about system prompts and user prompts is INCORRECT?',
    opts:[
      'A system prompt is typically defined by a developer or tester and is usually not visible to the chatbot user.',
      'A user prompt is the actual input of the chatbot’s user and is directly visible to that user.',
      'A system prompt changes with each interaction and forms the immediate context for each response.',
      'A system prompt may contain parts of a structured prompt, such as role, context and constraints.'],
    ans:[2],
    exp:'The incorrect statement gives the system prompt a property of the user prompt: it is the user prompt that changes with each interaction and forms the immediate context for each response, whereas the system prompt stays constant throughout the session (Syllabus 2.1.3). The other statements are true: the system prompt is normally defined by the developer or tester and not visible to the user, the user prompt is the visible input of the user, and a system prompt can contain role, context and constraints.' },

  { id:'s2a-013', ch:2, lo:'GenAI-2.1.3', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A team sets up an internal chatbot for its testers. Every answer must use formal language, follow ISTQB terminology and avoid speculation. Individual testers will ask for different things, for example boundary values for one field today and a review of a user story tomorrow.<br>Which setup BEST reflects the intended use of system and user prompts?',
    opts:['Put the tester’s concrete tasks in the system prompt and the language rules in each user prompt', 'Put the language rules and the tester’s concrete tasks together in one system prompt', 'Put the language rules in the first user prompt and the tasks in later user prompts', 'Put the language rules in the system prompt and the tester’s concrete tasks in user prompts'], ans:[3],
    exp:'Rules that apply to the entire conversation (tone, terminology, avoiding speculation) belong in the system prompt, set once and constant, while the specific tasks that change with every interaction belong in user prompts (Syllabus 2.1.3). Reversing the placement forces testers to repeat the rules and fixes the tasks. Combining everything in one system prompt cannot cover tasks that change. Placing the rules in only the first user prompt leaves them visible, editable and not guaranteed to frame later answers.' },

  { id:'s2a-014', ch:2, lo:'GenAI-2.1.3', k:'K2', type:'single', fmt:'combo', tier:3, sim:true,
    q:'A developer is drafting a system prompt for a testing assistant. Which of the following lines (i-v) BELONG in the system prompt rather than in an individual user prompt?<br><br>i. “Always answer in formal language and cite testing principles where relevant.”<br>ii. “Generate negative test cases for the attached login user story.”<br>iii. “You are a professional software testing assistant.”<br>iv. “List the differences between smoke testing and sanity testing, with examples.”<br>v. “Avoid speculation and state clearly when information is missing.”',
    opts:['i, ii and iv', 'i, iii and v', 'ii, iv and v', 'i, iii and iv'], ans:[1],
    exp:'Lines i, iii and v define the behavior, persona and operational rules for the whole conversation (tone, role, avoiding speculation), which is the purpose of a system prompt (Syllabus 2.1.3). Lines ii and iv are concrete tasks or questions of the chatbot user that change with each interaction, so they are user prompts. Each distractor combination contains at least one of these task lines.' },

  { id:'s2a-015', ch:2, lo:'GenAI-2.3.1', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each metric for evaluating GenAI results on test tasks (1-4) with its description (A-D).<br><br>1. Precision<br>2. Recall<br>3. Diversity<br>4. Execution success rate<br><br>A. The proportion of generated test artefacts that run as is in the test environment<br>B. The correctness of the output with respect to a specific objective, such as identifying anomalies<br>C. The ability to identify all relevant instances, such as valid and invalid equivalence partitions<br>D. The coverage of a wide range of scenarios, including edge cases, while avoiding repetition',
    opts:['1C, 2B, 3D, 4A', '1B, 2C, 3A, 4D', '1B, 2D, 3C, 4A', '1B, 2C, 3D, 4A'], ans:[3],
    exp:'Precision is correctness with respect to a specific objective (B), recall is the ability to find all relevant instances (C), diversity means covering varied scenarios without repetition (D), and execution success rate is the proportion of generated artefacts that run successfully as is (A) (Syllabus 2.3.1). The distractors swap pairs: precision with recall, diversity with execution success rate, or recall with diversity.' },

  { id:'s2a-016', ch:2, lo:'GenAI-2.3.1', k:'K2', type:'single', fmt:'scenario', tier:1, sim:true,
    q:'An LLM generated 40 automated test scripts for a web shop. When the team ran them in the test environment without any manual change, 34 of them executed without syntax errors or output format problems.<br>Which metric does the figure 34 out of 40 represent?',
    opts:['Precision of the scripts', 'Execution success rate', 'Time efficiency of generation', 'Recall of relevant scripts'], ans:[1],
    exp:'Execution success rate is the proportion of generated test artefacts that can be executed successfully as is in the test environment, for example scripts that run without syntax or format errors (Syllabus 2.3.1). Precision measures correctness with respect to a specific objective, such as identifying anomalies. Time efficiency compares generation time against manual effort. Recall measures the ability to identify all relevant instances, such as all equivalence partitions.' },

  { id:'s2a-017', ch:2, lo:'GenAI-2.3.1', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'An LLM produced 20 test cases for a money-transfer function. Reviewers found that all of them follow the same successful-transfer path with nearly identical steps and data values. Each case is correct and consistent with the specification.<br>Which metric reveals the main weakness of this result?',
    opts:['Recall', 'Relevance and contextual fit', 'Diversity', 'Time efficiency'], ans:[2],
    exp:'Diversity expresses how widely inputs and scenarios, including user behaviors and edge cases, are covered while avoiding repetition; near-identical cases score poorly (Syllabus 2.3.1). Relevance and contextual fit is satisfied, since the cases are consistent with the specification. Recall concerns finding all relevant instances such as every partition, which is a related but less direct description of repetition. Time efficiency compares generation time with manual effort, and nothing here concerns time.' },

  { id:'s2a-018', ch:2, lo:'GenAI-2.3.1', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about evaluating the results of GenAI on test tasks is INCORRECT?',
    opts:[
      'Task-specific metrics can be defined to complement the general metrics.',
      'Execution success rate counts generated test scripts that run after manual correction.',
      'Metrics can be automated, for instance by comparing output against a predefined reference.',
      'Given the non-deterministic nature of GenAI, metrics must be based on statistically relevant data.'],
    ans:[1],
    exp:'The incorrect statement alters the definition: execution success rate measures the proportion of generated test artefacts that can be executed successfully as is in the test environment, not after manual correction (Syllabus 2.3.1). The other statements are true: task-specific metrics complement the general ones, evaluation can be automated by comparing the output with a predefined reference, and because GenAI is non-deterministic the metrics must rest on statistically relevant data.' },

  { id:'s2a-019', ch:2, lo:'GenAI-2.3.1', k:'K2', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following pairs of a metric and its example are CORRECT for evaluating GenAI results on test tasks? Select TWO.',
    opts:['Relevance and contextual fit: how consistent the generated test cases are with the test basis', 'Recall: how many of the generated scripts can be executed as is in the test environment without manual changes', 'Accuracy: how quickly the tool produces test cases compared with manual creation', 'Time efficiency: the time the AI needs to generate test cases compared with a human', 'Precision: how widely the generated test cases cover different user behaviors and edge cases in the domain'], ans:[0,3],
    exp:'Relevance and contextual fit is about consistency with the test basis and domain requirements, and Time efficiency compares AI generation time with manual creation time (Syllabus 2.3.1). Executing scripts as is describes execution success rate, not recall. Speed relative to manual work describes time efficiency, not accuracy, which concerns overall correctness against a standard. Covering varied user behaviors describes diversity, not precision.' },

  { id:'s2a-020', ch:2, lo:'GenAI-2.3.2', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each technique for evaluating and refining prompts (1-4) with its description (A-D).<br><br>1. Iterative prompt modification<br>2. A/B testing of prompts<br>3. Output analysis<br>4. Integrate user feedback<br><br>A. Several versions of a prompt are created and compared using predefined metrics<br>B. A base prompt is adjusted step by step, based on actual results<br>C. Generated output is examined for inaccuracies or inconsistencies with respect to the test basis<br>D. Testers’ views on usefulness, clarity and level of detail are collected and used',
    opts:['1B, 2A, 3C, 4D', '1A, 2B, 3C, 4D', '1B, 2A, 3D, 4C', '1C, 2A, 3B, 4D'], ans:[0],
    exp:'Iterative prompt modification adjusts a base prompt based on results (B), A/B testing compares several prompt versions against predefined metrics (A), output analysis examines the output for inaccuracies against the test basis (C), and integrating user feedback uses testers’ input on usefulness and clarity (D) (Syllabus 2.3.2). The distractors swap iterative modification with A/B testing, output analysis with feedback, or iterative modification with output analysis.' },

  { id:'s2a-021', ch:2, lo:'GenAI-2.3.2', k:'K2', type:'single', fmt:'scenario', tier:2, sim:true,
    q:'Two testers wrote different prompts for the same API test generation task. The test manager wants an evidence-based decision on which prompt to adopt for the team.<br>Which technique for evaluating prompts is MOST appropriate?',
    opts:['Output analysis of the first prompt’s results', 'Collecting testers’ feedback on the output of one prompt', 'Comparing both versions against predefined metrics', 'Modifying one prompt step by step based on its results'], ans:[2],
    exp:'A/B testing creates multiple versions of a prompt and evaluates which one produces better results based on predefined metrics, which directly supports choosing between two prompts (Syllabus 2.3.2). Output analysis of one prompt shows the errors of that prompt but does not compare alternatives. Feedback on one prompt gives opinions about a single output. Step-by-step modification improves one prompt but does not decide between two.' },

  { id:'s2a-022', ch:2, lo:'GenAI-2.3.2', k:'K2', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'An LLM keeps generating test cases for a hotel booking system that mention a “loyalty tier” field. The specification, which is the test basis, contains no such field. The team wants to use this observation to improve the prompt.<br>Which technique is MOST appropriate for this purpose?',
    opts:['Output analysis, comparing results with the specification to understand the error', 'A/B testing, running the prompt twice and keeping the version that produced more test cases', 'Integrating user feedback, asking testers how clear and detailed they found the output', 'Adjusting prompt length, shortening the prompt so that fewer fields are mentioned'], ans:[0],
    exp:'Output analysis examines the generated output for inaccuracies or inconsistencies with respect to the test basis; understanding the type of error helps to refine the prompt so that similar defects are avoided (Syllabus 2.3.2). A/B testing compares versions against predefined metrics and counting test cases says nothing about invented fields. User feedback addresses usefulness and clarity, not factual inconsistency with the test basis. Shortening the prompt is an experiment on length and does not target the identified error.' },

  { id:'s2a-023', ch:2, lo:'GenAI-2.3.2', k:'K2', type:'single', fmt:'best', tier:2, sim:true,
    q:'Which of the following statements about adjusting prompt length and specificity is MOST consistent with the syllabus?',
    opts:['Adding context can improve the response in some cases, while shorter prompts may generalize better', 'Adding context improves the response, so a longer prompt is the safer choice for test tasks', 'Shorter prompts perform better because the LLM disregards details given after the first few sentences', 'Length and detail should stay fixed once the first prompt works, so later results stay comparable'], ans:[0],
    exp:'The syllabus advises experimenting with different lengths and levels of detail: sometimes more context improves the answer, in other cases a shorter prompt yields better generalization (Syllabus 2.3.2). Stating that longer is always the safer choice ignores the second case. Claiming the LLM disregards later details is not supported. Freezing the prompt after the first success contradicts the iterative improvement that the techniques aim for.' },

  { id:'s2a-024', ch:2, lo:'GenAI-2.3.2', k:'K2', type:'single', fmt:'incorrect', tier:3, sim:true,
    q:'Which of the following statements about evaluating and refining prompts in a test team is INCORRECT?',
    opts:[
      'Shared prompt libraries let colleagues build on the collective insights of the whole test team.',
      'A/B testing selects the better prompt version based on the testers’ general impression.',
      'Sharing prompt practices helps to standardize techniques and keep the quality consistent across the team.',
      'Evaluation and optimization sessions for prompts support continuous improvement over time.'],
    ans:[1],
    exp:'The incorrect statement alters the basis of the comparison: A/B testing creates multiple versions of a prompt and evaluates which one produces better results based on predefined metrics, not on a general impression (Syllabus 2.3.2). The other statements are true: shared prompt libraries let teams build on collective insights, sharing practices standardizes techniques and keeps quality consistent, and evaluation and optimization sessions support continuous improvement.' }
);
