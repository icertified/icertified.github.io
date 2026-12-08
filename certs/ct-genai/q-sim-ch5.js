(window.ICQ = window.ICQ || {});
(window.ICQ['ct-genai'] = window.ICQ['ct-genai'] || []).push(
  { id:'s5-001', ch:5, lo:'GenAI-5.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'According to Syllabus 5.1.1, which of the following is a risk of shadow AI?',
    opts:[
      'Overfitting of a personal AI tool to its training data, which weakens its results on unseen test tasks',
      'Vague intellectual property, because tools with unclear licensing agreements can expose users to disputes',
      'Opacity in how a personal AI tool reaches its outputs, which complicates debugging and validation',
      'Higher energy consumption, because unmanaged tools raise the load on data centers and networks'],
    ans:[1],
    exp:'Syllabus 5.1.1 names three shadow AI risks: information security and data privacy weaknesses, compliance and regulatory issues, and vague intellectual property when tools have unclear licensing agreements. Overfitting and opacity are challenges of fine-tuning a model (4.2.1), not risks the syllabus ties to shadow AI. Energy consumption and its load on data centers is an environmental concern of GenAI use (3.3), not a shadow AI risk. Only the intellectual property statement is listed under shadow AI.' },

  { id:'s5-002', ch:5, lo:'GenAI-5.1.1', k:'K1', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about the risks of shadow AI is INCORRECT?',
    opts:[
      'Using unapproved AI tools can lead to non-compliance with industry standards and regulations.',
      'Tools with unclear licensing agreements can expose users to intellectual property disputes.',
      'Personal AI tools used by testers may lack robust security, which can lead to data breaches.',
      'Weak security of personal AI tools exposes users to intellectual property disputes.'],
    ans:[3],
    exp:'The last statement is incorrect because it attaches the wrong consequence: weak security of personal AI tools leads to data breaches, whereas intellectual property disputes arise from unclear licensing agreements, especially when copyrighted data is processed without authorization (Syllabus 5.1.1). The other statements restate the syllabus: unapproved tools can cause non-compliance with standards and regulations, unclear licensing creates intellectual property exposure, and weak security can cause data breaches.' },

  { id:'s5-003', ch:5, lo:'GenAI-5.1.1', k:'K1', type:'multi', fmt:'twoOf', tier:1, sim:true,
    q:'Which TWO of the following are risks of shadow AI according to the syllabus?<br><br>Select TWO options.',
    opts:[
      'Personal AI tools may lack robust security, leading to potential data breaches.',
      'Personal AI tools may offer smaller context windows than the approved models.',
      'Using unapproved AI tools can lead to non-compliance with industry standards and regulations.',
      'Personal AI tools may increase the energy consumption of the test infrastructure.',
      'Personal AI tools may generate less diverse test data than the approved models.'],
    ans:[0,2],
    exp:'Syllabus 5.1.1 lists security and data privacy weaknesses (personal tools may lack robust security and cause breaches) and compliance and regulatory issues (unapproved tools can breach standards and regulations, with legal consequences). The third syllabus risk is vague intellectual property. Smaller context windows, higher energy consumption and less diverse test data are plausible technical concerns, but none of them is named as a shadow AI risk; they are not a consequence of the tool being unapproved.' },

  { id:'s5-004', ch:5, lo:'GenAI-5.1.4', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which of the following lists the key phases in the adoption of Generative AI in a test organization, in the correct order?',
    opts:[
      'Discovery; initiation and usage definition; utilization and iteration',
      'Awareness; initiation and usage definition; utilization and iteration',
      'Discovery; pilot and usage definition; utilization and iteration',
      'Discovery; initiation and usage definition; optimization and scaling'],
    ans:[0],
    exp:'Syllabus 5.1.4 defines three phases: 1. Discovery, 2. Initiation and usage definition, 3. Utilization and iteration. The distractors change exactly one phase name: awareness is only the purpose of the discovery phase, pilot is not a syllabus phase name, and optimization and scaling echo the goals of the last phase (sustainable benefits and scalability) but are not its name.' },

  { id:'s5-005', ch:5, lo:'GenAI-5.1.4', k:'K1', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each activity (1-4) with the adoption phase (A-C) in which the syllabus places it. A phase may be used more than once.<br><br>1. Providing testers with access to LLMs/SLMs<br>2. Evaluating LLM-powered test infrastructure<br>3. Measuring and managing the transformation to ensure sustainable benefits<br>4. Training test teams on GenAI concepts<br><br>A. Discovery<br>B. Initiation and usage definition<br>C. Utilization and iteration',
    opts:[
      '1B, 2A, 3C, 4A',
      '1A, 2C, 3B, 4A',
      '1A, 2B, 3C, 4A',
      '1A, 2B, 3A, 4C'],
    ans:[2],
    exp:'Syllabus 5.1.4: Discovery covers training on GenAI concepts, providing access to LLMs/SLMs and first experiments; Initiation and usage definition covers identifying and prioritizing use cases and evaluating LLM-powered test infrastructure; Utilization and iteration covers continuous monitoring, measurement and management of the transformation. So 1A, 2B, 3C, 4A is correct. Each distractor swaps one or two pairs, for example placing infrastructure evaluation in discovery or measurement in the usage-definition phase.' },

  { id:'s5-006', ch:5, lo:'GenAI-5.1.4', k:'K1', type:'single', fmt:'single', tier:2, sim:true,
    q:'Which of the following statements about the adoption phases of Generative AI in a test organization is CORRECT?',
    opts:[
      'The phases run in sequence for the whole organization, so the use cases advance from one phase to the next together.',
      'The phases run in parallel for different tools, but each use case stays in a single phase during a release.',
      'The phases run in sequence for each team, and the team returns to discovery whenever a new tool is released.',
      'The phases can run in parallel for different use cases, so test report analysis may be ahead of test automation.'],
    ans:[3],
    exp:'Syllabus 5.1.4 states that the phases can run in parallel for different use cases, for example test report analysis may be further along the roadmap while test automation is still in early phases. The other options describe an organization-wide strict sequence, tie the parallelism to tools and releases instead of use cases, or invent a per-team restart rule; none of these is in the syllabus.' },

  { id:'s5-007', ch:5, lo:'GenAI-5.2.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which of the following BEST reflects the strategy for building Generative AI capabilities in test teams described in the syllabus?',
    opts:[
      'Hands-on practice with various LLMs/SLMs, structured learning paths, and gradual know-how sharing within the organization',
      'Hands-on practice with one approved LLM, vendor certification paths, and know-how sharing inside each separate team',
      'Lecture-based training on LLM internals, structured learning paths, and gradual know-how sharing within the organization',
      'Hands-on practice with various LLMs/SLMs, individual self-study, and know-how held by a small group of AI specialists'],
    ans:[0],
    exp:'Syllabus 5.2.2 calls a hands-on approach essential: practicing with various LLMs/SLMs, following structured learning paths, and gradually developing know-how through sharing within the organization. The distractors alter one element each: a single LLM with vendor certification, theory-led lectures instead of practice, and self-study with knowledge concentrated in specialists instead of being shared through peer learning.' },

  { id:'s5-008', ch:5, lo:'GenAI-5.2.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'In the context of building Generative AI skills, what is a prompt pattern?',
    opts:[
      'A fixed sequence of prompts in which each output becomes the input of the next prompt step',
      'A set of worked examples inside a prompt that shows the LLM the expected output',
      'A reusable template for crafting prompts that guides GenAI toward consistent outputs',
      'A stored system prompt that defines the behavior and tone of the LLM for the entire conversation'],
    ans:[2],
    exp:'Syllabus 5.2.2 defines a prompt pattern as a reusable template for crafting effective prompts to guide GenAI toward consistent and reliable outputs; communities of practice share prompt pattern libraries. The distractors describe neighbouring concepts: prompt chaining (output feeds the next prompt), few-shot prompting (examples in the prompt) and a system prompt (conversation-wide behavior framework).' },

  { id:'s5-009', ch:5, lo:'GenAI-5.2.2', k:'K1', type:'single', fmt:'combo', tier:2, sim:true, noShuffle:true,
    q:'Which of the following activities (i-v) are associated with internal communities of practice for GenAI in test teams?<br><br>i. Holding regular meetings to highlight successful GenAI applications<br>ii. Sharing libraries of prompt patterns<br>iii. Appointing a central team that writes all prompts on behalf of the testers<br>iv. Documenting lessons learned from GenAI for test implementations across projects and domains<br>v. Assessing each tester with a final exam before any LLM may be used',
    opts:[
      'i, ii and iii',
      'i, ii and iv',
      'i, iii and v',
      'iii, iv and v'],
    ans:[1],
    exp:'Syllabus 5.2.2: communities of practice hold regular meetings to highlight successful GenAI applications and discuss challenges, share prompt pattern libraries, and document lessons learned across projects and domains. That makes i, ii and iv correct. Centralizing prompt writing (iii) and a gating exam (v) contradict the peer-learning, gradual-integration approach and are not in the syllabus, so every other combination includes at least one of them.' },

  { id:'s5-010', ch:5, lo:'GenAI-5.2.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'According to the syllabus, how does the role of testers evolve when Generative AI is adopted in a test organization?',
    opts:[
      'From AI-assisted test specialists to test design and test execution specialists',
      'From test design and test execution specialists to AI-assisted test specialists',
      'From test design and test execution specialists to prompt engineering specialists',
      'From test design and test execution specialists to AI model development specialists'],
    ans:[1],
    exp:'Syllabus 5.2.3: testers evolve from test design and test execution specialists to AI-assisted test specialists, combining test technique expertise with the skills to guide and verify AI-generated testware. The first option reverses the direction. Prompt engineering specialists and AI model development specialists are plausible-sounding targets, but prompt refinement is only one of the expanded tasks and testers do not become model developers.' },

  { id:'s5-011', ch:5, lo:'GenAI-5.2.3', k:'K1', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about how test processes and responsibilities shift with Generative AI is INCORRECT?',
    opts:[
      'Testers take on the development of an AI-based test strategy and AI-based risk management.',
      'Test managers establish AI governance frameworks for use cases and balance human and AI capabilities.',
      'Testers take on review of the overall AI-based output and maintenance of test-specific prompt libraries.',
      'Test managers coordinate GenAI-powered test agents in addition to leading human testers.'],
    ans:[0],
    exp:'The first statement is incorrect because it swaps the role: developing an AI-based test strategy and AI-based risk management are responsibilities of test managers, while testers expand into reviewing AI output, refining prompts and maintaining prompt libraries (Syllabus 5.2.3). The other statements are in the syllabus: managers establish governance frameworks and balance human and AI capabilities, testers maintain prompt libraries, and managers lead human testers and also coordinate with GenAI-powered test agents.' },

  { id:'s5-012', ch:5, lo:'GenAI-5.2.3', k:'K1', type:'multi', fmt:'twoOf', tier:2, sim:true,
    q:'Which TWO of the following are responsibilities that the syllabus adds for TEST MANAGERS in an AI-enabled test organization?<br><br>Select TWO options.',
    opts:[
      'Maintaining the library of test-specific prompts used by the team',
      'Developing an AI-based test strategy',
      'Refining the prompts used for individual test design tasks',
      'Fine-tuning the LLMs that the team uses',
      'Monitoring and control of AI-based test processes'],
    ans:[1,4],
    exp:'Syllabus 5.2.3 states that test manager responsibilities are updated to include the development of an AI-based test strategy, AI-based risk management, and monitoring and control of AI-based test processes. Maintaining prompt libraries and refining prompts are listed as expanded tasks of testers, so they are the subject-swapped distractors. Fine-tuning LLMs is not assigned to test managers in the syllabus.' },

  { id:'s5-013', ch:5, lo:'GenAI-5.1.2', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A test organization has given its testers access to several LLMs. Three months later management cannot tell whether the tools have improved anything, because nobody defined what improvement should look like. Which key aspect of a Generative AI strategy for testing was MOST likely neglected?',
    opts:[
      'Providing comprehensive training so that testers have the technical and ethical skills to use the tools',
      'Ensuring that the selected LLMs are compatible with the existing test infrastructure',
      'Defining measurable test objectives and collecting metrics on the effectiveness of GenAI results',
      'Establishing process guidelines on sensitive data, transparency and quality gates for generated testware'],
    ans:[2],
    exp:'Syllabus 5.1.2 starts the strategy with measurable test objectives (more test productivity, shorter test cycles, better test quality) and requires specific metrics to measure the effectiveness of GenAI results. Without them nobody can say whether the LLMs help. Training, infrastructure compatibility and process guidelines are genuine strategy aspects, but a gap in any of them would show up as skill problems, integration problems or compliance problems, not as an inability to judge improvement.' },

  { id:'s5-014', ch:5, lo:'GenAI-5.1.2', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A team uses an LLM to generate test conditions from a requirements repository. The generated tests are often inconsistent, because many requirement pages are outdated or contradict each other. Which aspect of the Generative AI strategy MOST directly addresses this problem?',
    opts:[
      'Selecting an LLM whose scalability matches the growth of the test suite',
      'Training the testers in prompt refinement techniques for test condition generation',
      'Collecting metrics that compare generated test conditions with manually designed ones',
      'Maintaining accurate and relevant input data, protected by robust security procedures'],
    ans:[3],
    exp:'Syllabus 5.1.2 states that the effectiveness of LLM-powered testing depends on accurate, relevant input data, and that maintaining high-quality input data is key to results that can be trusted. Outdated and contradictory requirements are a data quality problem. Scalability, prompt training and metrics are valid strategy aspects, but better prompts or measurements cannot compensate for poor input, and metrics would only reveal the symptom.' },

  { id:'s5-015', ch:5, lo:'GenAI-5.1.2', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about the aspects of a Generative AI strategy for software testing is INCORRECT?',
    opts:[
      'LLM selection should be aligned with the test objectives, with compatibility with existing test infrastructure considered.',
      'Training programs should define transparency obligations, such as stating what was generated using GenAI.',
      'Training programs should give test teams both technical and ethical skills for using GenAI tools.',
      'Process guidelines should include rules for the use of sensitive data and quality gates for generated testware.'],
    ans:[1],
    exp:'The second statement is incorrect: Syllabus 5.1.2 places transparency obligations, for example stating what was generated using GenAI, in the process guidelines, together with rules for sensitive data and quality gates; training programs provide technical and ethical skills. The other statements are in the syllabus: aligning LLM selection with test objectives and infrastructure, technical and ethical skills in training, and guidelines covering sensitive data and quality gates with review of generated testware.' },

  { id:'s5-016', ch:5, lo:'GenAI-5.1.2', k:'K2', type:'single', fmt:'match', tier:2, sim:true, noShuffle:true,
    q:'Match each key aspect of a Generative AI strategy (1-4) with its description (A-D).<br><br>1. Test objectives<br>2. Data quality<br>3. Training programs<br>4. Compliance and ethics<br><br>A. Guidelines with rules for sensitive data, transparency obligations and quality gates with review<br>B. Measurable goals such as higher productivity, shorter test cycles and better test quality<br>C. Building the technical and ethical skills of the test team<br>D. Accurate and relevant input data protected by robust security procedures',
    opts:[
      '1B, 2D, 3C, 4A',
      '1D, 2B, 3C, 4A',
      '1B, 2D, 3A, 4C',
      '1B, 2C, 3D, 4A'],
    ans:[0],
    exp:'Syllabus 5.1.2: measurable test objectives are productivity, cycle time and quality (1B); data quality means accurate, relevant, secured input data (2D); comprehensive training provides technical and ethical skills (3C); compliance and ethics are supported by process guidelines on sensitive data, transparency and quality gates (4A). Each distractor mapping swaps one or two of these pairs, for instance giving data quality the goals or training the guidelines.' },

  { id:'s5-017', ch:5, lo:'GenAI-5.1.3', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A test team works on a proprietary telecom protocol. A general-purpose LLM scores well on public benchmarks but keeps producing test cases with wrong protocol terminology. The team owns several thousand reviewed protocol test cases. Which selection criterion should the team evaluate NEXT?',
    opts:[
      'Community and support, to find users who have solved terminology problems with the model',
      'Recurring cost, to confirm that a larger model fits within the budget for the test task',
      'Fine-tuning potential, to see whether domain-specific data can improve accuracy and relevance',
      'Model performance, by comparing public code generation benchmark scores of further models'],
    ans:[2],
    exp:'Syllabus 5.1.3 lists fine-tuning potential as the criterion for evaluating whether a model can usefully be fine-tuned with domain-specific data to increase accuracy and relevance in specialized contexts. The team has exactly such data and the problem is domain terminology. Community support and cost remain relevant but do not address the gap, and public benchmark scores are what already misled the team: performance should be assessed on the targeted test tasks against the organization’s own benchmarks.' },

  { id:'s5-018', ch:5, lo:'GenAI-5.1.3', k:'K2', type:'single', fmt:'single', tier:2, sim:true,
    q:'Which of the following BEST describes how the criterion “model performance” should be applied when selecting an LLM/SLM for test tasks?',
    opts:[
      'Evaluate the model on public code generation benchmarks and adopt the highest-ranking model',
      'Evaluate the model against the vendor-published scores for natural language processing tasks',
      'Evaluate the model against community leaderboards covering general image and text analysis',
      'Evaluate the model on the targeted test tasks against the organization’s own benchmarks'],
    ans:[3],
    exp:'Syllabus 5.1.3 says the model’s performance should be evaluated for the targeted test tasks against the organization’s benchmarks, using metrics such as those in section 2.3.1, because only a few public benchmarks are specifically focused on software test tasks. Public code generation, vendor NLP scores and community leaderboards measure other tasks and do not show how the model behaves on the organization’s own test work.' },

  { id:'s5-019', ch:5, lo:'GenAI-5.1.3', k:'K2', type:'single', fmt:'incorrect', tier:2, sim:true,
    q:'Which of the following statements about selecting LLMs/SLMs for software test tasks is INCORRECT?',
    opts:[
      'Many benchmarks evaluate software test tasks specifically, whereas few cover NLP, code generation or image analysis.',
      'Recurring costs include licensing fees and operational expenses and should fit the budget for the targeted test tasks.',
      'Active community support and detailed documentation help with implementation and troubleshooting.',
      'Fine-tuning with domain-specific data can increase accuracy and relevance in specialized contexts.'],
    ans:[0],
    exp:'The first statement is incorrect: Syllabus 5.1.3 notes that while many benchmarks exist for NLP, code generation or image analysis, only a few focus specifically on software test tasks, so model performance is evaluated against the organization’s own benchmarks. The other three restate the criteria: recurring cost (licensing and operations), community and support (documentation), and fine-tuning potential with domain-specific data.' },

  { id:'s5-020', ch:5, lo:'GenAI-5.1.3', k:'K2', type:'multi', fmt:'twoOf', tier:3, sim:true,
    q:'Which TWO of the following are key criteria for selecting LLMs/SLMs for software test tasks that are named in Syllabus 5.1.3?<br><br>Select TWO options.',
    opts:[
      'Recurring cost, covering licensing and operational expenses',
      'Number of parameters, as an indicator of the quality of the model on test tasks',
      'Response latency of the model measured under peak load conditions',
      'Community and support, including active forums and detailed documentation',
      'Market share and reputation of the vendor that provides the model'],
    ans:[0,3],
    exp:'Syllabus 5.1.3 names four key selection criteria: model performance on the targeted test tasks, fine-tuning potential, recurring cost (licensing and operational expenses) and community and support (active community and detailed documentation). The recurring cost and community and support options are two of these. Number of parameters, response latency and vendor market share are reasonable-sounding factors, but they are not among the criteria the syllabus lists; model performance on the organization’s own benchmarks is the named way to judge quality and speed.' },

  { id:'s5-021', ch:5, lo:'GenAI-5.2.1', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A tester pastes production defect reports, including customer names and e-mail addresses, into a public chatbot to ask for a trend analysis. Which knowledge or skill area was MOST clearly lacking?',
    opts:[
      'Prompt refinement techniques that improve the quality of the generated trend analysis',
      'Data sanitization and privacy-preserving prompt engineering before sharing testware with an LLM',
      'Assessing the capabilities of different LLMs for defect report analysis tasks before use',
      'Evaluation methods for checking the accuracy of the AI-generated analysis against the source defect data'],
    ans:[1],
    exp:'Syllabus 5.2.1 requires testers to understand the data security implications of sharing testware with LLMs, to sanitize data by removing or masking sensitive, personal or confidential information, and to follow privacy-preserving prompt engineering practices. The described action exposes personal data, which is exactly that gap. Prompt refinement, assessing LLM capabilities and evaluating AI-generated testware are real competencies, but none of them would have prevented the disclosure.' },

  { id:'s5-022', ch:5, lo:'GenAI-5.2.1', k:'K2', type:'single', fmt:'best', tier:3, sim:true,
    q:'A test team routes every task, even reformatting small sets of test data, to the largest available LLM. Cost and energy use rise, with no gain in quality. Which skill or knowledge area would MOST directly help the testers?',
    opts:[
      'Understanding how the model context window limits the amount of input per prompt',
      'Developing review methods that check generated testware before it is reused',
      'Selecting right-sized models and usage patterns to reduce computational overhead',
      'Understanding the inherent risks of GenAI along with common mitigation strategies'],
    ans:[2],
    exp:'Syllabus 5.2.1 lists environmental considerations as part of essential knowledge: optimizing model selection and usage patterns to reduce computational overhead, selecting right-sized models for test tasks, and balancing the benefits of GenAI automation against cost and energy consumption. The problem is oversizing. Context window understanding, review methods and risk awareness are other listed skills, but they do not address needless cost and energy use.' },

  { id:'s5-023', ch:5, lo:'GenAI-5.2.1', k:'K2', type:'single', fmt:'best', tier:2, sim:true,
    q:'Which of the following BEST describes the mix of competencies that testers need to evaluate LLM-driven testing in tasks such as test case generation and defect report analysis?',
    opts:[
      'Machine learning engineering expertise to train an LLM from scratch for each test task',
      'Prompt engineering expertise supplemented by general knowledge of information technology',
      'Test automation expertise extended with detailed knowledge of the APIs offered by LLM vendors',
      'Domain and test expertise combined with AI skills such as prompt engineering'],
    ans:[3],
    exp:'Syllabus 5.2.1 says testers must combine domain and test expertise with AI skills (prompt engineering techniques, understanding context windows, test review methods) to evaluate LLM-driven testing. The distractors drop an element of this mix: ML engineering is not required to use LLMs in test processes, prompt skills alone lack test and domain expertise, and vendor API knowledge is a technical detail rather than an essential competency.' },

  { id:'s5-024', ch:5, lo:'GenAI-5.2.1', k:'K2', type:'single', fmt:'combo', tier:2, sim:true, noShuffle:true,
    q:'Which of the following statements (i-v) describe skills and knowledge areas that testers need for working effectively with Generative AI in test processes?<br><br>i. Understanding the context windows of the models they use<br>ii. Mastering the algorithms needed to retrain foundation models<br>iii. Developing methods to review AI-generated testware<br>iv. Relying on AI skills in place of domain and test expertise<br>v. Balancing the benefits of GenAI automation against cost and energy consumption',
    opts:[
      'i, iii and v',
      'i, ii and v',
      'ii, iii and iv',
      'i, iii and iv'],
    ans:[0],
    exp:'Syllabus 5.2.1 names prompt engineering, understanding model context windows, and developing test review methods as essential, and includes balancing the benefits of GenAI automation with cost and energy impact, so i, iii and v are correct. Retraining foundation models (ii) is not an essential tester skill, and replacing domain and test expertise with AI skills (iv) contradicts the syllabus, which requires combining them. Every other option contains ii or iv.' }
);
