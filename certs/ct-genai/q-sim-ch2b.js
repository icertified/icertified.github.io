(window.ICQ = window.ICQ || {});
(window.ICQ['ct-genai'] = window.ICQ['ct-genai'] || []).push(
  /* ===================== GenAI-2.2.1 Test analysis ===================== */
  { id:'s2b-001', ch:2, lo:'GenAI-2.2.1', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A tester at a medical-device company wants an LLM to find defects in the requirements for an infusion pump’s dose-limit module before test design starts.\n\nWhich of the following structured prompts is BEST suited to this task?',
    opts:[
      'Role: Act as a test analyst.<br>Context: The dose-limit requirements of an infusion pump will be tested next sprint.<br>Instruction: Derive prioritised test conditions from the requirements.<br>Input data: [requirements REQ-101 to REQ-124]<br>Constraints: Cite the requirement ID for each test condition.<br>Output format: Table with condition ID, requirement ID, priority and rationale.',
      'Role: Act as a test analyst.<br>Context: The dose-limit requirements of an infusion pump will be tested next sprint.<br>Instruction: Identify ambiguities, inconsistencies and missing information in the requirements.<br>Input data: [dose-limit requirements of typical infusion pumps, as known from your training]<br>Constraints: Cite the issue type for each finding.<br>Output format: Table with issue ID, issue type, description and clarification question.',
      'Role: Act as a test analyst.<br>Context: The dose-limit requirements of an infusion pump will be tested next sprint.<br>Instruction: Identify ambiguities, inconsistencies and missing information in the requirements.<br>Input data: [requirements REQ-101 to REQ-124]<br>Constraints: Cite the requirement ID for each finding.<br>Output format: Table with requirement ID, issue type, description and clarification question.',
      'Role: Act as a test analyst.<br>Context: The dose-limit requirements of an infusion pump will be tested next sprint.<br>Instruction: Summarise the requirements in plain language for the test team.<br>Input data: [requirements REQ-101 to REQ-124]<br>Constraints: Keep the requirement IDs in the summary.<br>Output format: Table with requirement ID and plain-language summary.'],
    ans:[2],
    exp:'The correct prompt matches the task of Syllabus 2.2.1, identifying potential defects in the test basis: it asks for ambiguities, inconsistencies and missing information and supplies the real requirements as input data, so each finding can be traced to the actual document. The prompt that derives prioritised test conditions performs test analysis on a basis that has not been reviewed. The prompt that draws on typical pump requirements from the model’s training provides no real input data, so findings may be hallucinated. The summarising prompt yields a different work product and reveals no defects.' },

  { id:'s2b-002', ch:2, lo:'GenAI-2.2.1', k:'K3', type:'single', fmt:'promptImprove', tier:2, sim:true,
    q:'A tester drafted this prompt to check test coverage for a bank’s funds-transfer feature:\n\nRole: Act as a test analyst.\nContext: A retail bank is releasing a new funds-transfer feature.\nInstruction: Check whether our test conditions cover the requirements.\nInput data: The requirements are attached.\nConstraints: Be accurate.\nOutput format: A short summary.\n\nThe LLM answers “coverage looks good”, and the tester cannot tell which requirement is covered by which condition. Which improvement BEST addresses the problem?',
    opts:[
      'Attach the test conditions as input data and ask for a table mapping each requirement to condition IDs, flagging gaps.',
      'Specify the role as a senior banking test analyst and ask the LLM to apply the experience of that role to the coverage check.',
      'Add the constraint that the LLM double-checks its conclusion and states a confidence level for the overall coverage statement.',
      'Change the instruction to generate new test conditions for the funds-transfer requirements so that coverage is reached.'
    ], ans:[0],
    exp:'Coverage analysis (Syllabus 2.2.1) works by mapping requirements to test conditions. The draft never supplies the test conditions, so the LLM cannot compare anything, and the short-summary format hides the mapping. Supplying both artefacts and asking for a requirement-to-condition table flagging gaps fixes the input data and the output format, and the tester can verify each row. A richer role changes tone, not the missing input. A self-check and confidence level do not make the answer verifiable and the LLM may sound sure without evidence. Generating new conditions changes the task: it does not show whether the existing conditions cover the requirements.' },

  { id:'s2b-003', ch:2, lo:'GenAI-2.2.1', k:'K3', type:'single', fmt:'chainOrder', tier:3, sim:true,
    q:'A tester at a public-sector agency wants to refine the acceptance criteria of a user story for an online permit renewal. The tester uses prompt chaining and wants to analyse first the ambiguities, then the testability and finally the completeness, with every result verified manually and corrected before the next prompt is sent. The planned steps are listed in random order:\n\ni. Ask the LLM to assess the testability of the cleaned acceptance criteria.\nii. Ask the LLM to evaluate the completeness of the refined acceptance criteria.\niii. Ask the LLM to identify ambiguities in the user story and its acceptance criteria.\niv. Check the ambiguity findings manually and correct them before continuing.\nv. Check the testability findings manually and correct them before continuing.\nvi. Check the completeness findings manually and correct them.\n\nWhich sequence of steps is MOST appropriate?',
    opts:[
      'iii, i, iv, v, ii, vi',
      'iii, iv, i, v, ii, vi',
      'iii, iv, i, ii, v, vi',
      'iii, iv, ii, vi, i, v'
    ], ans:[1],
    exp:'Syllabus 2.2.1 (prompt chaining exercise) analyses a story first for ambiguities, then testability, then completeness, and each result is verified and corrected so the next prompt starts from a clean result: iii, iv, i, v, ii, vi. The sequence that asks for testability before the ambiguity findings are checked lets errors flow forward. The sequence that runs the completeness check before the testability findings are verified does the same one step later. The sequence that analyses completeness before testability contradicts the order given in the stem, even though each result is verified.' },

  { id:'s2b-004', ch:2, lo:'GenAI-2.2.1', k:'K3', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A tester at a tax authority asks an LLM to prioritise 40 test conditions for an online benefits-claim portal. The prompt contains the conditions and the instruction “Prioritise these test conditions by risk.” No risk information is supplied. The LLM returns a ranking that simply follows the order of the features in the requirements document.\n\nWhich action BEST improves the next attempt?',
    opts:[
      'Add the source code of the portal so that the LLM can derive the priorities from the implementation and its complexity.',
      'Assign the LLM the role of a senior risk manager so that it applies its own judgement about the severity of each failure.',
      'Supply likelihood and impact of failure per condition, plus regulatory and defect history, then review the ranking.',
      'Supply the test cases executed in the previous release and ask the LLM to rank by their earlier execution order.'
    ], ans:[2],
    exp:'Syllabus 2.2.1 states that risk-based prioritisation needs information on the likelihood and impact of failure of each test condition, and can take regulatory aspects and defect history into account; the quality of the input drives the quality of the output, and the ranking still needs human review. Source code is not a substitute for risk ratings and does not express impact. A senior-risk-manager role changes the persona but supplies no data to base the judgement on. Ranking by earlier execution order repeats history instead of risk and would not reflect regulatory exposure or failure impact.' },

  { id:'s2b-005', ch:2, lo:'GenAI-2.2.1', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'A tester must analyse an 80-page requirements document for a loan-origination system and produce ambiguity findings, test conditions and a risk-based priority order. A first attempt used one long prompt for all three results. The prioritised list looked plausible, but a review showed that several conditions rested on a misread interest-rate rule that the ambiguity list had not flagged, so the priorities were unusable. The tester can spend review time at defined points but cannot re-derive every result.\n\nWhich approach is MOST appropriate for the next attempt?',
    opts:[
      'Run one prompt per result, ambiguities then conditions then priorities, and review each output before it is passed on.',
      'Keep one prompt for the three results and add ambiguity findings from an earlier project as examples.',
      'Ask the LLM to write the best possible analysis prompt, then run that prompt once on the whole document.',
      'Keep one prompt for the three results and add a role, a fixed output structure and a request to flag uncertain items.'
    ], ans:[0],
    exp:'Syllabus 2.2.5 recommends prompt chaining for complex tasks that need precision, with the result of each step checked before the next. Here the three results depend on one another and the first attempt failed because an unflagged misreading propagated; a review after the ambiguity stage would have caught it. Examples from an earlier project show a format but add no checkpoint, so the error would still travel unseen. Asking the LLM to write the prompt helps when the tester cannot formulate one, which is not the problem, and still runs everything at once. A better-structured single prompt still produces all results together, so the same propagation can occur.' },

  { id:'s2b-006', ch:2, lo:'GenAI-2.2.1', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A tester has a user story and a GUI wireframe image for the zone-scheduling screen of a smart-irrigation app. Both are attached to the chat. The user story states the business rule that a schedule runs for 1 to 120 minutes. The tester wants an LLM to produce acceptance criteria (test analysis).\n\nWhich of the following structured prompts is BEST suited?',
    opts:[
      'Role: Act as a test analyst.<br>Context: A smart-irrigation app lets owners schedule watering for each garden zone.<br>Instruction: Write acceptance criteria for the user story, taking the screen elements into account.<br>Input data: [user story] and [wireframe image of the scheduling screen]<br>Constraints: Apply the business rule that a schedule runs for 1 to 120 minutes; do not invent elements missing from the wireframe.<br>Output format: Numbered list of testable criteria, one condition per item.',
      'Role: Act as a test analyst.<br>Context: A smart-irrigation app lets owners schedule watering for each garden zone.<br>Instruction: Write acceptance criteria for the user story, taking typical irrigation-app screens into account.<br>Input data: [user story]<br>Constraints: Apply the business rule that a schedule runs for 1 to 120 minutes; do not invent unusual elements or buttons.<br>Output format: Numbered list of testable criteria, one condition per item.',
      'Role: Act as a test analyst.<br>Context: A smart-irrigation app lets owners schedule watering for each garden zone.<br>Instruction: Write acceptance criteria for the user story, taking the screen elements into account.<br>Input data: [user story] and [wireframe image of the scheduling screen]<br>Constraints: Use clear and concise language, one sentence per criterion; do not invent elements missing from the wireframe.<br>Output format: Numbered list of testable criteria, one condition per item.',
      'Role: Act as a test analyst.<br>Context: A smart-irrigation app lets owners schedule watering for each garden zone.<br>Instruction: Generate detailed test cases for the scheduling screen, taking the screen elements into account.<br>Input data: [user story] and [wireframe image of the scheduling screen]<br>Constraints: Apply the business rule that a schedule runs for 1 to 120 minutes; do not invent elements missing from the wireframe.<br>Output format: Table with test ID, steps and expected result.'],
    ans:[0],
    exp:'Syllabus 2.2.1 describes a multimodal test analysis prompt: text and image input data together, plus constraints such as business rules, producing well-formed acceptance criteria. The correct prompt supplies both the story and the wireframe and applies the stated duration rule. The text-only prompt leaves out the wireframe, so the LLM can only guess the screen from typical apps. The prompt with the wireframe but only style constraints omits the duration rule, so criteria on that field are not grounded. The test-case prompt produces a different work product (test design), not the acceptance criteria that the analysis task asks for.' },

  /* ===================== GenAI-2.2.2 Test design and implementation ===================== */
  { id:'s2b-007', ch:2, lo:'GenAI-2.2.2', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A tester wants to generate Gherkin-style scenarios for the story “As a recipient, I want to reschedule my parcel delivery so that I am at home when it arrives.” The team has two approved examples, each with a user story, its test conditions and the resulting Given-When-Then scenarios.\n\nWhich of the following prompts is BEST suited?',
    opts:[
      'Role: Act as a test analyst.<br>Context: You are testing a parcel-delivery tracking service.<br>Instruction: Write Gherkin scenarios for the story, applying Given-When-Then best practices.<br>Input data: [user story] and [test conditions of the story]<br>Constraints: Write one scenario per test condition and keep the steps short.<br>Output format: Gherkin feature file.',
      'Role: Act as a test analyst.<br>Context: You are testing a parcel-delivery tracking service.<br>Instruction: Write Gherkin scenarios for the story, following the pattern of the two approved examples.<br>Input data: [two approved examples] and [user story]<br>Constraints: Write as many scenarios as you consider useful for the story.<br>Output format: Gherkin feature file.',
      'Role: Act as a test analyst.<br>Context: You are testing a parcel-delivery tracking service.<br>Instruction: Write Gherkin scenarios for the story, following the pattern of the two approved examples.<br>Input data: [two approved examples], [user story] and [test conditions of the story]<br>Constraints: Write one scenario per test condition.<br>Output format: Table with scenario ID, given, when and then.',
      'Role: Act as a test analyst.<br>Context: You are testing a parcel-delivery tracking service.<br>Instruction: Write Gherkin scenarios for the story, following the pattern of the two approved examples.<br>Input data: [two approved examples], [user story] and [test conditions of the story]<br>Constraints: Write one scenario per test condition.<br>Output format: Gherkin feature file in the layout of the examples.'
    ], ans:[3],
    exp:'Few-shot prompting (Syllabus 2.1.2, 2.2.5) is the fit when approved examples exist and the output must follow a specific pattern such as Gherkin. The correct prompt supplies the examples, the new story and its test conditions, ties scenarios to the conditions, and requests the example layout. The prompt without examples relies on generic best practice, so house style is not reproduced. The prompt that lets the LLM write as many scenarios as it likes gives no link to the test conditions, so coverage cannot be checked. The prompt that requests a table departs from the Gherkin layout of the examples, so the output cannot be used as the feature file.' },

  { id:'s2b-008', ch:2, lo:'GenAI-2.2.2', k:'K3', type:'single', fmt:'chainOrder', tier:3, sim:true,
    q:'A tester uses prompt chaining to generate and validate functional test cases for an airline check-in story. The steps are listed in random order:\n\ni. Ask the LLM to produce a table that maps each acceptance criterion to the generated test cases.\nii. Ask the LLM to draft a prompt for generating end-to-end test procedures, and refine that prompt.\niii. Submit the reviewed acceptance criteria and ask the LLM for functional test cases in the agreed format.\niv. Add test cases for the criteria that the reviewed table shows as uncovered.\nv. Review the generated test cases against the acceptance criteria and correct them.\n\nWhich sequence of steps is MOST appropriate?',
    opts:[
      'iii, i, v, iv, ii',
      'iii, v, ii, i, iv',
      'iii, v, i, ii, iv',
      'iii, v, i, iv, ii'
    ], ans:[3],
    exp:'Syllabus 2.2.2 describes this chain: generate functional test cases in a specified format, verify completeness through a coverage table, and only then create a meta-prompt for end-to-end procedures. Human review of the generated cases comes before the coverage table, and uncovered criteria are closed before moving on: iii, v, i, iv, ii. Building the table before reviewing the cases maps unverified output. Drafting the end-to-end prompt before the coverage check builds on a possibly incomplete case set. Drafting it before the gaps are closed has the same weakness one step later.' },

  { id:'s2b-009', ch:2, lo:'GenAI-2.2.2', k:'K3', type:'single', fmt:'promptImprove', tier:2, sim:true,
    q:'A tester drafted this prompt for test data for a retail-banking statement module:\n\nRole: Act as a test data engineer.\nContext: We test the statement module of a retail-banking system.\nInstruction: Create test data for customer accounts.\nInput data: Use the attached export of our production customer table as the template.\nConstraints: Make the data realistic.\nOutput format: CSV file.\n\nThe security officer rejects the prompt: real customer records must not be sent to the LLM. The data must still be realistic and cover boundary and invalid values. Which improvement BEST solves the problem?',
    opts:[
      'Keep the production export, but add a constraint that the LLM removes names and account numbers from the generated output.',
      'Specify the role as a privacy officer who checks that the generated data complies with data protection rules.',
      'Replace the production export with three real customer rows chosen as examples of the expected format.',
      'Replace the export with the table schema and field rules, and ask for synthetic records including boundary and invalid values.'
    ], ans:[3],
    exp:'Syllabus 2.2.2 lists test data synthesis: GenAI can create representative, privacy-preserving synthetic data covering extreme situations without exposing sensitive information. Supplying schema and field rules instead of real records keeps personal data out of the prompt while still guiding realism and boundary coverage. Removing names from the output does not help because the real records were already sent to the LLM. A privacy-officer role changes the persona but the export is still submitted. Three real rows still expose genuine customer data and give little guidance on boundary and invalid values.' },

  { id:'s2b-010', ch:2, lo:'GenAI-2.2.2', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'A tester must create test procedures for a new voice-controlled smart-speaker skill. The skill specification is available, but the team has no test procedures for any comparable product. The tester\'s first prompt, "Write test procedures for this skill", returned generic steps that ignored spoken-input aspects such as misrecognised phrases and background noise. The tester does not know which information and instructions the LLM needs to do better.\n\nWhich next step is MOST appropriate?',
    opts:[
      'Have the LLM propose a prompt from the specification and goal, listing what it still needs, then refine it.',
      'Add three test procedures from a web-form project as examples and run the first prompt again on the specification.',
      'Split the task into prompts for intents, spoken phrases and procedures, and check each result before the next prompt.',
      'Run the same prompt again at a lower temperature and ask for more detailed steps per requirement.'
    ], ans:[0],
    exp:'Syllabus 2.1.2 and 2.2.5 describe meta prompting as suited to new tasks and to cases where the tester cannot formulate the prompt: the LLM helps craft it and the tester evaluates and refines it. Here the failure comes from not knowing what to ask. Web-form procedures as examples would pull the output toward the wrong kind of product, since no suitable examples exist. Chaining adds checkpoints but still needs prompts the tester cannot yet write well. A lower temperature and more detail repeat the same underspecified request and do not tell the tester what information is missing.' },

  { id:'s2b-011', ch:2, lo:'GenAI-2.2.2', k:'K3', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A tester gives an LLM a suite of 25 test cases for a warehouse-management system, each with a risk rating and its dependencies, and asks for an execution order. In the result, TC-14 (ship pallet) is scheduled before TC-09 (create pallet), although TC-14 depends on TC-09, and two high-risk cases appear last. The explanation that comes with the ranking sounds convincing.\n\nWhat is the MOST appropriate next action?',
    opts:[
      'Regenerate the ranking in a new conversation and keep the version with the fewest dependency violations and risk errors.',
      'Accept the ranking because the coherent explanation shows that the LLM weighed risks and dependencies correctly.',
      'Check the order against dependencies and risk ratings, fix the errors and continue the chain from the corrected order.',
      'Remove the dependencies from the input so the LLM ranks by risk, then adjust the order for the dependencies manually.'
    ], ans:[2],
    exp:'Syllabus 2.2.2 notes that test execution scheduling and prioritisation require multi-criteria reasoning and that results must be manually verified to detect reasoning errors in the LLM output. The tester checks the order against the known dependencies and risk ratings, fixes it, and passes the verified list on in the chain. Regenerating until fewer violations appear leaves the checking undone and relies on non-deterministic output. A persuasive explanation is not evidence of correct logic. Removing the dependencies drops input the task needs and moves the hardest part of the reasoning to manual work.' },

  { id:'s2b-012', ch:2, lo:'GenAI-2.2.2', k:'K3', type:'single', fmt:'promptImprove', tier:2, sim:true,
    q:'A test automation engineer drafted this prompt:\n\nRole: Act as a test automation engineer.\nContext: We test the in-app purchase flow of a mobile game.\nInstruction: Write automated test scripts for the purchase flow.\nInput data: The purchase flow is described in the attached design document.\nConstraints: Make the scripts maintainable.\nOutput format: Source code.\n\nThe generated scripts use a framework the team does not use, and their steps do not match the approved test cases. Which improvement BEST addresses the problem?',
    opts:[
      'Define the role as a senior automation architect with experience in mobile game frameworks.',
      'Supply the approved test cases as input data and state framework and conventions in the constraints.',
      'Extend the instruction to also generate additional test cases that cover the purchase flow more broadly.',
      'Ask the LLM to choose the most suitable framework and to explain its choice in the output.'
    ], ans:[1],
    exp:'Syllabus 2.2.2 describes automated script generation as translating structured test cases into code compatible with a given framework. The draft supplies a design document instead of the test cases and names no framework, so the LLM invents both. Providing the approved test cases as input and fixing framework and conventions in the constraints addresses both defects. A more senior role does not supply the missing information. Generating additional test cases moves away from implementing the approved ones. Letting the LLM pick the framework creates the mismatch with the team’s tooling that the tester wants to remove.' },

  /* ===================== GenAI-2.2.3 Automated regression testing ===================== */
  { id:'s2b-013', ch:2, lo:'GenAI-2.2.3', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A test automation engineer wants an LLM to implement the manual test case “Set heating schedule and verify setpoint” as a keyword-driven script. The team’s keyword library is documented, complete and fixed (no keywords may be added), and two finished example scripts exist.\n\nWhich of the following prompts is BEST suited?',
    opts:[
      'Role: Act as a test automation engineer.<br>Context: The team automates tests of a smart-thermostat app with a keyword-driven framework.<br>Instruction: Implement the test case as a script, following the pattern of the two examples.<br>Input data: [keyword library documentation], [two example scripts] and [manual test case]<br>Constraints: Create new keywords wherever a step has no matching keyword.<br>Output format: Script in the syntax of the examples, plus definitions of the new keywords.',
      'Role: Act as a test automation engineer.<br>Context: The team automates tests of a smart-thermostat app with a keyword-driven framework.<br>Instruction: Implement the test case as a script, following the pattern of the two examples.<br>Input data: [keyword library documentation], [two example scripts] and [manual test case]<br>Constraints: Use keywords from the library; mark unmapped steps with a comment.<br>Output format: Script in the syntax of the examples.',
      'Role: Act as a test automation engineer.<br>Context: The team automates tests of a smart-thermostat app with a keyword-driven framework.<br>Instruction: Implement the test case as a script using the keywords of the library.<br>Input data: [keyword library documentation] and [manual test case]<br>Constraints: Use keywords from the library; mark unmapped steps with a comment.<br>Output format: Script in the syntax of the library.',
      'Role: Act as a test automation engineer.<br>Context: The team automates tests of a smart-thermostat app with a keyword-driven framework.<br>Instruction: Implement the test case as a script, following the pattern of the two examples.<br>Input data: [two example scripts] and [manual test case]<br>Constraints: Use the team’s keywords; mark unmapped steps with a comment.<br>Output format: Script in the syntax of the examples.'],
    ans:[1],
    exp:'Syllabus 2.2.3 and 2.2.5 link keyword-driven script implementation with few-shot prompting: the LLM maps predefined keywords to test steps and copies the pattern of the examples. The correct prompt supplies the keyword documentation, the examples and the test case, and makes unmapped steps visible instead of invented. The prompt that lets the LLM create new keywords works against a predefined library. The prompt without examples gives no pattern to follow although two exist. The prompt that refers to “the team’s keywords” without supplying the library invites the LLM to hallucinate plausible keyword names.' },

  { id:'s2b-014', ch:2, lo:'GenAI-2.2.3', k:'K3', type:'single', fmt:'chainOrder', tier:3, sim:true,
    q:'After a nightly regression run of a logistics-routing API suite, a tester analyses the results with prompt chaining in one LLM conversation. The planned steps are listed in random order:\n\ni. Ask the LLM to group failures with similar symptoms into clusters.\nii. Ask the LLM to compare the raw results with the test specification and list discrepancies.\niii. Ask the LLM to cross-check the findings and the updated list for inconsistencies.\niv. Ask the LLM to update the known-anomalies list with the clustered failures.\nv. Review the discrepancy list against the logs and correct it.\n\nWhich sequence of steps is MOST appropriate?',
    opts:[
      'ii, v, i, iv, iii',
      'ii, i, v, iv, iii',
      'ii, v, iv, i, iii',
      'i, ii, v, iv, iii'
    ], ans:[0],
    exp:'Syllabus 2.2.3 (test report analysis) proceeds from analysing the results against the specification, through clustering similar defects and maintaining the known-anomalies list, to a final cross-check, each step linked to the next. A manual review of the discrepancy list must come before clustering so the next step starts from a verified result: ii, v, i, iv, iii. Clustering before the review builds clusters on unchecked discrepancies. Updating the known-anomalies list before clustering means the list receives individual failures instead of grouped ones. Clustering before comparing with the specification has no verified discrepancies to group.' },

  { id:'s2b-015', ch:2, lo:'GenAI-2.2.3', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'After a redesign of a mobile banking app, 40 GUI regression scripts fail because element locators changed. The team repaired three scripts by hand. All three applied the same change: old locators were replaced by new accessibility identifiers that follow an internal naming convention, which is not written down anywhere. The remaining 37 scripts need the same kind of change, and a tester will run each repaired script afterwards.\n\nWhich approach is MOST appropriate for the remaining scripts?',
    opts:[
      'Give the LLM the old and repaired versions of the three scripts and run the remaining scripts through one repeated prompt.',
      'Describe the redesigned screens and their new identifiers in words and ask the LLM to update each script accordingly.',
      'Create one prompt per changed element in a script and check each repaired element before the next prompt.',
      'Ask the LLM to design a repair prompt from the failing scripts, then use that prompt on the 37 scripts.'
    ], ans:[0],
    exp:'Syllabus 2.2.5 recommends few-shot prompting for repetitive tasks with a specific pattern. The three before-and-after scripts carry the undocumented naming convention, so the other 37 are changed consistently, and the later test run is the check (self-healing tests, Syllabus 2.2.3). A written description of the screens cannot express a convention nobody has recorded, so identifiers would vary between scripts. Chaining per element multiplies prompts for a pattern that does not need stepwise verification. A generated repair prompt would lack the convention too, since the task and the pattern are already clear from the examples.' },

  { id:'s2b-016', ch:2, lo:'GenAI-2.2.3', k:'K3', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'After a merge into the premium-calculation module of an insurance system, the team asks an LLM to analyse the code diff and recommend which of the 300 automated regression tests the CI pipeline should run. The LLM proposes 12 tests and describes the affected areas.\n\nWhich action is MOST appropriate?',
    opts:[
      'Treat it as a suggestion and check it against traceability data and dependencies before narrowing the CI run.',
      'Run the 12 proposed tests as the regression set, because the LLM analysed the code changes and listed the affected areas.',
      'Discard the proposal and run the whole suite, since code-change analysis lies outside what GenAI supports.',
      'Run the 12 proposed tests and let the LLM flag the other 288 tests as obsolete.'
    ], ans:[0],
    exp:'Syllabus 2.2.3 lists impact analysis and test optimisation as GenAI-supported activities, but states that GenAI can make mistakes and output must be checked according to the associated risk. Verifying the proposed selection against traceability and dependency information before reducing the run is the appropriate use. Running only the proposal trusts an unverified selection, so regressions in missed areas may slip through. Dropping the proposal wastes a supported use case. Marking the remaining tests obsolete treats a one-off impact analysis as a statement about test value, which it is not.' },

  { id:'s2b-017', ch:2, lo:'GenAI-2.2.3', k:'K3', type:'single', fmt:'promptImprove', tier:3, sim:true,
    q:'After a payments API changed, a tester drafted this prompt:\n\nRole: Act as a test automation engineer.\nContext: Our REST regression suite fails after the payments API changed.\nInstruction: Fix the failing test scripts.\nInput data: The failing scripts are attached.\nConstraints: Keep the scripts working.\nOutput format: The updated scripts.\n\nThe LLM guessed endpoint names and rewrote expected values in the assertions to match whatever the API now returns. Which improvement BEST addresses this?',
    opts:[
      'Specify the role as a senior API test engineer who writes careful, defect-revealing assertions for payment flows.',
      'Lower the temperature so that the LLM produces more consistent repairs for each failing script.',
      'Add three scripts repaired for other services as examples and ask for repairs in the same style.',
      'Add the old and new API specifications as input data and forbid weakening the assertions.'
    ], ans:[3],
    exp:'Syllabus 2.2.3 says GenAI can adapt scripts to evolving API specifications. It needs those specifications as input data, and a constraint that keeps the checks meaningful. Without the specifications the LLM guesses endpoints, and “keep the scripts working” invites weaker assertions that hide defects. A better role label supplies no facts. A lower temperature only makes the guesses more repeatable: it supplies no facts about the new API and does not stop weakened assertions. Examples repaired for other services show a style but contain nothing about this API’s new contract, so the guessing and the weakened assertions would remain.' },

  { id:'s2b-018', ch:2, lo:'GenAI-2.2.3', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A tester wants an LLM to analyse the nightly regression results of a logistics-routing API: compare them with the test specification, cluster similar failures and tell which failures are already known anomalies.\n\nWhich of the following structured prompts is BEST suited?',
    opts:[
      'Role: Act as a test analyst.<br>Context: The nightly regression results of a routing API are available.<br>Instruction: Compare the results with the specification, cluster similar failures and flag known ones.<br>Input data: [raw results log], [test specification] and [known-anomalies list]<br>Constraints: Flag a failure as known if it also failed in the previous nightly run; label the others new.<br>Output format: Table with cluster ID, failed test IDs, discrepancy and known or new.',
      'Role: Act as a test analyst.<br>Context: The nightly regression results of a routing API are available.<br>Instruction: Compare the results with the specification, cluster similar failures and flag known ones.<br>Input data: [raw results log] and [known-anomalies list]<br>Constraints: Flag a failure as known if its ID is on the list; label the others new.<br>Output format: Table with cluster ID, failed test IDs, discrepancy and known or new.',
      'Role: Act as a test analyst.<br>Context: The nightly regression results of a routing API are available.<br>Instruction: Compare the results with the specification, cluster similar failures and flag known ones.<br>Input data: [raw results log], [test specification] and [known-anomalies list]<br>Constraints: Flag a failure as known if its ID is on the list; label the others new.<br>Output format: Table with cluster ID, failed test IDs, discrepancy and known or new.',
      'Role: Act as a test analyst.<br>Context: The nightly regression results of a routing API are available.<br>Instruction: Compare the results with the specification, cluster similar failures and flag known ones.<br>Input data: [raw results log] and [test specification]<br>Constraints: Flag a failure as known if its ID is on the list; label the others new.<br>Output format: Table with cluster ID, failed test IDs, discrepancy and known or new.'],
    ans:[2],
    exp:'Syllabus 2.2.3 (regression test report analysis) uses a structured prompt that compares the results with the test specification, clusters similar failures and checks them against a known-anomalies list. The correct prompt supplies all three inputs and defines “known” through that list, so the output is verifiable. The prompt without the test specification cannot identify discrepancies between expected and actual results. The prompt that refers to a list it does not supply leaves the LLM to guess what is known. The prompt that treats a repeat failure as known replaces the anomalies list with a different definition.' },

  /* ===================== GenAI-2.2.4 Test monitoring and control ===================== */
  { id:'s2b-019', ch:2, lo:'GenAI-2.2.4', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A test manager on a hospital-software project wants an LLM to prepare the weekly test-monitoring summary for the steering group, highlighting deviations from the plan. Execution and defect exports from the test management tool and the plan targets are available.\n\nWhich of the following structured prompts is BEST suited?',
    opts:[
      'Role: Act as a test manager.<br>Context: Week 6 of 8 of the integration test phase of a patient-records system.<br>Instruction: Calculate test progress and defect trends and highlight deviations from the plan targets.<br>Input data: [execution export], [defect export] and [plan targets]<br>Constraints: Base statements on the supplied data and name missing data.<br>Output format: Metrics table followed by a five-sentence plain-language summary.',
      'Role: Act as a test manager.<br>Context: Week 6 of 8 of the integration test phase of a patient-records system.<br>Instruction: Calculate test progress and defect trends and highlight deviations from the plan targets.<br>Input data: [execution export] and [defect export]<br>Constraints: Base statements on the supplied data and name missing data.<br>Output format: Metrics table followed by a five-sentence plain-language summary.',
      'Role: Act as a test manager.<br>Context: Week 6 of 8 of the integration test phase of a patient-records system.<br>Instruction: Forecast the release date and the number of defects still to be found.<br>Input data: [execution export], [defect export] and [plan targets]<br>Constraints: Base statements on the supplied data and name missing data.<br>Output format: Metrics table followed by a five-sentence plain-language summary.',
      'Role: Act as a test manager.<br>Context: Week 6 of 8 of the integration test phase of a patient-records system.<br>Instruction: Calculate test progress and defect trends and highlight deviations from the plan targets.<br>Input data: [execution export], [defect export] and [plan targets]<br>Constraints: Base statements on the supplied data and name missing data.<br>Output format: Table of raw metrics in the terminology of the test management tool, for the test team.'],
    ans:[0],
    exp:'Syllabus 2.2.4 describes GenAI analysing test data from management tools, detecting deviations from the plan and producing natural-language summaries for stakeholders. The correct prompt supplies execution data, defect data and the plan targets and asks for a table plus a plain-language summary suited to a steering group. Leaving out the plan targets removes the baseline for deviations. Forecasting a release date and defect count is a different task from reporting deviations and goes beyond what the exports support. A raw-metrics table in tool terminology suits the test team, not the stated stakeholder audience.' },

  { id:'s2b-020', ch:2, lo:'GenAI-2.2.4', k:'K3', type:'single', fmt:'promptImprove', tier:2, sim:true,
    q:'A test manager drafted this prompt five days before a release:\n\nRole: Act as a test manager.\nContext: The release is in five days and testing is behind schedule.\nInstruction: Tell us how to get back on track.\nInput data: See the current test status.\nConstraints: Be practical.\nOutput format: Recommendations.\n\nThe LLM answers with generic advice such as “add more testers” and “extend the deadline”. Which improvement BEST addresses the problem?',
    opts:[
      'Define the role as a seasoned test manager with long experience in rescuing late projects and recovering releases.',
      'Attach execution status, risk ratings of open tests and tester capacity, and request a reprioritised schedule.',
      'Extend the output format to a ranked list of at least twenty recommendations, each with a short rationale.',
      'Add the constraint that the recommendations must be creative and must not repeat the common advice found in project guides.'
    ], ans:[1],
    exp:'Syllabus 2.2.4 states that GenAI supports test control by giving insights for reprioritising tests, adjusting schedules and reallocating resources, which requires concrete data. The draft only points to “the current test status”, so the LLM has nothing specific to reason about. Supplying execution status, risk ratings and capacity, and asking for a reprioritised schedule, makes the answer specific and checkable. A more experienced role does not add facts. A longer list gives more generic advice. A creativity constraint pushes towards novel but ungrounded suggestions.' },

  { id:'s2b-021', ch:2, lo:'GenAI-2.2.4', k:'K3', type:'single', fmt:'scenario', tier:3, sim:true,
    q:'A team uses an LLM to turn the test management export into a weekly summary. This week the summary states “defect trend stable, no deviation from plan.” The tester sees in the tool that open critical defects rose from 3 to 9, and that numbers in the summary do not match the export. The test manager wants to decide on control actions this afternoon.\n\nWhat should the tester do FIRST?',
    opts:[
      'Ask the LLM for a more detailed justification of the “stable” statement and use that answer for the decision.',
      'Send the summary to the steering group with a short comment, since the summary is refreshed weekly anyway.',
      'Compare the summary with the export, find the misread data, correct the figures and prompt, then decide.',
      'Regenerate the summary with a lower temperature setting and use the new version for the decision.'
    ], ans:[2],
    exp:'Syllabus 2.2.3 and chapter 3 require that GenAI output be checked depending on the associated risk; control decisions rest on correct monitoring data. The tester verifies the summary against the source export, finds why the figures differ and corrects the data handling or prompt before any decision. A more detailed justification can sound convincing while staying wrong. Forwarding the summary with a comment passes on figures known to be inconsistent. A lower temperature may reduce variability but does not verify correctness and can repeat the same misreading.' },

  { id:'s2b-022', ch:2, lo:'GenAI-2.2.4', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'At the end of each iteration, a test manager exports execution results from two tools that use different status names ("Blocked" in one, "On hold" in the other). The manager wants the LLM to reconcile the two exports, compute progress and defect-trend metrics, detect deviations from the plan and propose control actions. In the last iteration a single prompt produced a report whose executed-test total was too high, and a deviation action was planned on that figure. The manager can check totals against the tool exports in a few minutes.\n\nWhich approach is MOST appropriate this time?',
    opts:[
      'Run separate prompts for reconciliation, metrics, deviations and actions, checking totals before metrics.',
      'Use one prompt with both exports and last iteration\'s report as an example of the expected content and layout.',
      'Ask the LLM to write one reporting prompt in the first iteration and reuse it each iteration without further checks.',
      'Use one prompt with a role, the metric formulas and a request to show its calculations for each reported figure.'
    ], ans:[0],
    exp:'Syllabus 2.2.5 recommends prompt chaining for complex tasks needing precision, with each result verified before the next step. The stages depend on each other and the earlier wrong total fed the action, so the reconciled figures should be checked before metrics and actions are produced. A previous report as an example shows the layout, not whether the new totals are right. A generated prompt reused without checks repeats the earlier failure. A single prompt that shows its calculations still delivers actions in the same response, so a wrong reconciliation has already shaped them when the manager sees it.' },

  { id:'s2b-023', ch:2, lo:'GenAI-2.2.4', k:'K3', type:'single', fmt:'chainOrder', tier:3, sim:true,
    q:'A test manager uses prompt chaining for test monitoring and control in a smart-meter project. The planned steps are listed in random order:\n\ni. Ask the LLM to compare the verified metrics with the plan targets and list deviations and likely risks.\nii. Ask the LLM to propose control actions, such as reprioritising tests or reallocating testers, for the listed deviations.\niii. Export execution and defect data from the test management tool and ask the LLM to compute progress and defect-trend metrics.\niv. Check the computed metrics against the figures in the tool and correct them.\nv. Ask the LLM to write a plain-language summary of the deviations and proposed actions for stakeholders.\n\nWhich sequence of steps is MOST appropriate?',
    opts:[
      'iii, i, iv, ii, v',
      'iii, iv, ii, i, v',
      'iii, iv, i, ii, v',
      'iii, iv, i, v, ii'
    ], ans:[2],
    exp:'Syllabus 2.2.4 covers metrics analysis and deviation detection, control proposals and natural-language summaries. In a chain the metrics are computed and then verified before they are compared with the plan, deviations come before control actions that respond to them, and the stakeholder summary describes both: iii, iv, i, ii, v. Comparing with the plan before verifying the metrics builds on unchecked numbers. Proposing actions before the deviations are listed gives actions without a stated cause. Writing the summary before the actions are proposed leaves the stakeholder text incomplete.' },

  { id:'s2b-024', ch:2, lo:'GenAI-2.2.4', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'Release 2.4 of an IoT gateway firmware has completed testing. The test manager wants an LLM to draft the test completion report for management, including lessons learned. The final metrics, the defect summary, the release criteria and the notes of the team retrospective are available.\n\nWhich of the following structured prompts is BEST suited?',
    opts:[
      'Role: Act as a test manager.<br>Context: Testing of IoT gateway firmware release 2.4 has finished.<br>Instruction: Write the completion report: results against release criteria, open risks and lessons learned.<br>Input data: [final metrics] and [defect summary]<br>Constraints: Base lessons learned on the retrospective notes.<br>Output format: Report with sections for results, risks and lessons.',
      'Role: Act as a test manager.<br>Context: Testing of IoT gateway firmware release 2.4 has finished.<br>Instruction: Write the completion report: results against release criteria, open risks and lessons learned.<br>Input data: [final metrics], [defect summary], [release criteria] and [retrospective notes]<br>Constraints: Add the lessons learned that are typical for firmware projects of this size.<br>Output format: Report with sections for results, risks and lessons.',
      'Role: Act as a test manager.<br>Context: Testing of IoT gateway firmware release 2.4 has finished.<br>Instruction: Decide whether release 2.4 can ship and justify the decision.<br>Input data: [final metrics], [defect summary], [release criteria] and [retrospective notes]<br>Constraints: Base the decision on the metrics and mention the most important defects.<br>Output format: One-page decision memo.',
      'Role: Act as a test manager.<br>Context: Testing of IoT gateway firmware release 2.4 has finished.<br>Instruction: Write the completion report: results against release criteria, open risks and lessons learned.<br>Input data: [final metrics], [defect summary], [release criteria] and [retrospective notes]<br>Constraints: Base lessons learned on the retrospective notes.<br>Output format: Report with sections for results, risks and lessons.'],
    ans:[3],
    exp:'Syllabus 2.2.4 includes GenAI-generated test completion reports that highlight successes and lessons learned. The correct prompt supplies metrics, defects, release criteria and retrospective notes, grounds the lessons in the team’s own notes and asks for results, open risks and lessons in a structured report. The prompt that omits release criteria and retrospective notes names a source it was not given, so lessons would be invented. The prompt that adds typical firmware lessons produces lessons that are not the team’s own. The prompt that asks for a ship decision requests a management decision, not the requested report.' },

  /* ===================== GenAI-2.2.5 Select and apply prompting techniques ===================== */
  { id:'s2b-025', ch:2, lo:'GenAI-2.2.5', k:'K3', type:'single', fmt:'promptCompare', tier:3, sim:true, noShuffle:true,
    q:'A tester must detect anomalies in test logs from a new IoT sensor product line. The task is new to the team, no labelled examples exist, and the tester does not know how to formulate the prompt. The tester wants to co-create the prompt with the LLM.\n\nWhich of the following prompts is BEST suited?',
    opts:[
      'Role: Act as a test analyst.<br>Context: Test logs of a new sensor product line, for which the team has no earlier approach, must be checked.<br>Instruction: Detect anomalies in the logs of the sensor tests of the new product line.<br>Input data: [sensor test logs]<br>Constraints: Report genuine anomalies, not noise, and cite the log line and its timestamp.<br>Output format: Table of anomalies with log line, severity and description.',
      'Role: Act as a prompt engineer for software testing.<br>Context: Anomaly detection in logs of a new IoT sensor line; no earlier approach exists.<br>Instruction: Create a prompt to detect anomalies in such logs; ask clarifying questions where needed.<br>Input data: [objective description and a log excerpt]<br>Constraints: Use the six-part prompt structure.<br>Output format: Prompt text and listed assumptions.',
      'Role: Act as a prompt engineer for software testing.<br>Context: Test logs of a new IoT sensor line must be checked for anomalies, and the team has no earlier approach.<br>Instruction: Create a good, reusable prompt for log analysis in test projects.<br>Input data: None, to keep the prompt general.<br>Constraints: Keep the prompt short and use plain language.<br>Output format: Prompt text with a short explanation.',
      'Role: Act as a test analyst.<br>Context: Test logs of a new sensor product line must be checked.<br>Instruction: Detect anomalies in the logs, following the pattern of the examples.<br>Input data: [three labelled logs from another product] and [sensor test logs]<br>Constraints: Use the same labels as the examples, cite the log line and add a short comment.<br>Output format: Table of anomalies with log line and label.'
    ], ans:[1],
    exp:'Syllabus 2.1.2 and 2.2.5 describe meta prompting: a general description of the objective and task guides the LLM to create the prompt, which the tester evaluates and refines in an iterative, paired way. The correct prompt states the objective, supplies a log excerpt, invites clarifying questions and asks for the prompt plus its assumptions. The first prompt asks directly for the analysis, leaving the tester’s uncertainty about the prompt untouched. The third asks for a prompt but gives no objective details or input, so the result is generic. The last uses few-shot prompting with examples from another product, which do not represent the new logs and do not exist for this one.' },

  { id:'s2b-026', ch:2, lo:'GenAI-2.2.5', k:'K3', type:'single', fmt:'promptImprove', tier:2, sim:true,
    q:'A tester drafted this prompt:\n\nRole: Act as a test analyst.\nContext: We test the tariff-calculation function of a smart-meter billing system.\nInstruction: Write test cases for the user story.\nInput data: [user story]\nConstraints: Follow our team’s test case style.\nOutput format: Our standard test case format.\n\nEach run produces test cases with a different layout and wording; the team’s style is not reproduced. Which improvement BEST addresses the problem?',
    opts:[
      'Split the task into three prompts (conditions, cases, coverage check) and verify each result.',
      'Ask the LLM to write the prompt for this task itself, then evaluate and refine it over a few iterations.',
      'Extend the role to a senior test analyst with long experience in energy billing and smart-meter systems.',
      'Add two approved test cases for similar stories as examples and ask the LLM to follow their structure.'
    ], ans:[3],
    exp:'Syllabus 2.2.5 recommends few-shot prompting for tasks with a specific, repeated output pattern: examples show the layout and wording that “our style” cannot convey, because the LLM does not know it. Splitting into verified steps (prompt chaining) improves precision of complex tasks but does not tell the model what the team format looks like. Meta prompting produces a better-worded prompt, yet the style information is still missing. A longer role description adds domain flavour, not the format. Only the examples make the pattern explicit.' },

  { id:'s2b-027', ch:2, lo:'GenAI-2.2.5', k:'K3', type:'single', fmt:'chainOrder', tier:3, sim:true,
    q:'A test team faces a new, complex test task and combines three prompting techniques in one use case. The steps are listed in random order:\n\ni. Adapt the examples contained in the generated prompt to the team’s own artefacts.\nii. Split the task into subtasks and verify each intermediate output before starting the next.\niii. Describe the objective and task in general terms and ask the LLM to create an initial prompt.\niv. Evaluate the final output against the test basis.\nv. Add the refined prompt to the team’s shared prompt library.\n\nWhich sequence of steps is MOST appropriate?',
    opts:[
      'iii, i, ii, v, iv',
      'ii, iii, i, iv, v',
      'i, iii, ii, iv, v',
      'iii, i, ii, iv, v'
    ], ans:[3],
    exp:'Syllabus 2.2.5 describes the combination: meta prompting creates an initial prompt (iii); that prompt may contain examples which must be adapted, which is few-shot prompting (i); finally the task is divided into subtasks so intermediate results can be validated, which is prompt chaining (ii). The final output is then evaluated (iv) and the refined prompt shared (v, Syllabus 2.3.2). Sharing the prompt before the evaluation spreads an unproven prompt. Starting with the chain, or adapting examples before the generated prompt exists, reverses the dependency between the techniques.' },

  { id:'s2b-028', ch:2, lo:'GenAI-2.2.5', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'A tester must automate a 20-step end-to-end test case for a railway ticket-vending machine using the team\'s keyword library. The payment state set in steps 6 to 8 determines what steps 9 to 14 must do. A script generated from the whole test case in one prompt failed at step 9; the cause was a wrong assumption in step 7, found only when the script ran. Scripts for two other machines exist, but their flows differ.\n\nWhich approach is MOST appropriate?',
    opts:[
      'Generate the script from the whole test case in one prompt, giving the two other machines\' scripts as examples.',
      'Generate the script in groups of consecutive steps, running and checking each group before the next group is requested.',
      'Ask the LLM to write the script-generation prompt, then run that prompt once on the whole test case.',
      'Generate the script from the whole test case in one prompt that lists the keyword library and asks the LLM to state its assumptions.'
    ], ans:[1],
    exp:'Syllabus 2.2.5 lists test automation among the uses of prompt chaining, where each step is checked for functional correctness before continuing. The dependency between steps makes intermediate verification essential. Few-shot examples from other machines show a style but do not verify the logic of this flow. Meta prompting helps to create a prompt, not to validate each part of the script. One zero-shot prompt with the whole test case yields a script whose faulty early steps are found late, if at all.' },

  { id:'s2b-029', ch:2, lo:'GenAI-2.2.5', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'A test team receives a different kind of task nearly every week: log analysis, test data synthesis, a defect-report summary, a migration checklist. Inputs and expected outputs differ each time. The prompt library built last quarter holds 14 prompts, and almost none was used twice. Testers say that writing a good prompt for an unfamiliar task type takes longer than doing the task by hand.\n\nWhich approach is MOST appropriate for the coming weeks?',
    opts:[
      'Give the LLM a short task description and have it draft a prompt, then review and refine it before use.',
      'Grow the library with a few-shot prompt per past task type and pick the closest one for a new task.',
      'Split a new task into stages with one prompt each and have a tester verify each stage\'s result.',
      'Insert the task description into one standard structured prompt template used for the weekly tasks.'
    ], ans:[0],
    exp:'Syllabus 2.1.2 says meta prompting suits situations where efficiency and prompt optimisation matter, and 2.2.5 recommends it for flexible, dynamic tasks and for crafting prompts for new tasks, using the LLM\'s knowledge of effective prompts. Last quarter\'s library was rarely reused, so a larger few-shot library would repeat that waste, since examples fit only tasks of one pattern. Chaining adds verification inside a task but does not reduce the effort of writing prompts. A single template cannot adapt to inputs and outputs that differ each week, and it leaves the testers\' difficulty with unfamiliar tasks unsolved.' },

  { id:'s2b-030', ch:2, lo:'GenAI-2.2.5', k:'K3', type:'single', fmt:'technique', tier:2, sim:true,
    q:'A tester must convert 300 free-text incident tickets from a public-transport operator into JSON records for a defect dashboard that rejects any record whose field names or severity values differ from its fixed structure. Tickets use mixed wording for severity ("urgent", "sev 2", "minor-ish"). A first attempt described the structure in words in the prompt; the output mixed "Severity" and "severity" and invented severity values. Five tickets have already been converted correctly by hand, including the severity mapping.\n\nWhich approach is MOST appropriate?',
    opts:[
      'Put the five converted tickets in the prompt as input-output pairs and check output batches against the structure.',
      'Repeat the prompt with a stricter word description of the structure and a lower temperature.',
      'Process each ticket with its own prompt and a manual review of the result before the next ticket.',
      'Have the LLM propose its own JSON structure from sample tickets and then convert the 300 tickets using that structure.'
    ], ans:[0],
    exp:'Syllabus 2.2.5 recommends few-shot prompting for repetitive tasks with a specific or constrained output format. The five converted tickets show exact field names and how mixed severity wording maps to allowed values, which the word description failed to convey. A stricter description with lower temperature repeats the approach that already failed. A prompt and manual review per ticket suits complex tasks needing stepwise verification and would be heavy for 300 uniform conversions. A structure proposed by the LLM would conflict with the dashboard, whose structure is already fixed.' }
);
