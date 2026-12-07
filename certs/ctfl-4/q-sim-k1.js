(window.ICQ = window.ICQ || {});
(window.ICQ['ctfl-4'] = window.ICQ['ctfl-4'] || []).push(
  { id:'f1-001', ch:1, lo:'FL-1.5.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which team members do testers work with to create suitable acceptance tests?',
    opts:['Operations and support staff','Project steering committee','Business representatives','Software architecture reviewers'], ans:[2],
    exp:'Syllabus 1.5.2: in the whole team approach testers collaborate with business representatives to help them create suitable acceptance tests. Operations and support staff, a steering committee and architecture reviewers are not named for this task. Developers are the partners for agreeing the test strategy and automation approaches, which is a different collaboration.' },

  { id:'f1-002', ch:1, lo:'FL-1.5.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What do testers agree with developers on in the whole team approach?',
    opts:['The test strategy and the test automation approaches','The release dates and the project staffing budget','The review roles and the agenda of review meetings','The defect priorities and the support escalation rules'], ans:[0],
    exp:'Syllabus 1.5.2: testers work with developers to agree on the test strategy and to decide on test automation approaches. Release dates and budgets are project management matters, review roles belong to the review process (3.2.3), and defect priorities or escalation rules are not what the whole team approach names for tester-developer collaboration.' },

  { id:'f1-003', ch:1, lo:'FL-1.5.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What does sharing the same workspace, physical or virtual, facilitate in the whole team approach?',
    opts:['Lower costs of tools and test environments','Separation of testing and development duties','Formal reporting of test results to managers','Communication and interaction in the team'], ans:[3],
    exp:'Syllabus 1.5.2: team members share the same workspace, physical or virtual, because co-location facilitates communication and interaction. Lower tool costs and formal reporting are not given as reasons. Separating testing from development duties is the opposite of the approach, where anyone with the necessary skills can perform any task.' },

  { id:'f1-004', ch:1, lo:'FL-1.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which typical test objective corresponds to the verification of a test object?',
    opts:['Ensuring that the required coverage of the test object is achieved','Checking whether specified requirements have been fulfilled','Checking that the test object is complete and works as stakeholders expect','Giving stakeholders the information needed for informed decisions'], ans:[1],
    exp:'Syllabus 1.1.1: verifying whether specified requirements have been fulfilled is the verification objective. Checking that the test object is complete and works as the stakeholders expect is validation, the other objective that is often confused with it. Ensuring coverage and informing stakeholders are separate typical test objectives.' },

  { id:'f1-005', ch:1, lo:'FL-1.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which of the following is a typical objective of testing in the syllabus?',
    opts:['Analyzing the causes of failures and removing the defects','Implementing and improving the processes that prevent errors','Causing failures and finding defects in the test object','Defining the staff and schedule for the project'], ans:[2],
    exp:'Syllabus 1.1.1 lists causing failures and finding defects as a typical test objective. Analyzing causes and removing defects is debugging (1.1.2), which is a separate activity from testing. Implementing and improving processes is quality assurance (1.2.2), and defining staff and schedule is project management, not a test objective.' },

  { id:'f1-006', ch:1, lo:'FL-1.2.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Testing is a major form of which kind of activity, according to the syllabus?',
    opts:['Quality control','Quality assurance','Process improvement','Defect prevention'], ans:[0],
    exp:'Syllabus 1.2.2: testing is a product-oriented, corrective approach and is a major form of quality control, alongside formal methods, simulation and prototyping. Quality assurance, process improvement and defect prevention describe the process-oriented, preventive side that focuses on implementing and improving the development and test processes, not on checking the product itself.' },

  { id:'f1-007', ch:1, lo:'FL-1.2.2', k:'K1', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which of the following is NOT a form of quality control named in the syllabus?',
    opts:['Formal methods such as model checking','Simulation of the intended behavior','Improvement of the development processes','Prototyping of the user interface'], ans:[2],
    exp:'Syllabus 1.2.2: besides testing, quality control includes formal methods (model checking and proof of correctness), simulation and prototyping. Improving the development processes is the focus of quality assurance, a process-oriented, preventive approach, so it is not a form of quality control. The other three are named quality control forms.' },

  { id:'f1-008', ch:1, lo:'FL-1.2.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'On what basis does quality assurance work, according to the syllabus?',
    opts:['A good product, once tested, proves that the process is sound','A good process, followed correctly, generates a good product','A corrective focus on activities that find defects in the product','A set of tests that detects failures before the release date'], ans:[1],
    exp:'Syllabus 1.2.2: QA works on the basis that if a good process is followed correctly, it will generate a good product. The first option reverses the direction. The third describes testing, a product-oriented corrective approach, and the fourth describes test activities, not the process-oriented preventive logic of QA.' },

  { id:'f1-009', ch:2, lo:'FL-2.1.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Why does every development activity have a corresponding test activity in good practice?',
    opts:['So that testers can sign off the work products of each phase','So that the same test objectives are reused across test levels','So that test execution can start once coding of a phase ends','So that all development activities are subject to quality control'], ans:[3],
    exp:'Syllabus 2.1.2: for every software development activity there is a corresponding test activity, so that all development activities are subject to quality control. Sign-off is not the stated reason, test levels have specific and different objectives rather than reused ones, and test execution timing is not the purpose of this practice.' },

  { id:'f1-010', ch:2, lo:'FL-2.1.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Starting test analysis and design in the matching development phase supports which principle?',
    opts:['Defect clustering in a few modules','Early testing from the lifecycle start','The pesticide paradox of repeated tests','Context dependence of the test approach'], ans:[1],
    exp:'Syllabus 2.1.2: test analysis and design for a test level begin during the corresponding development phase so that testing adheres to the principle of early testing. Defect clustering, the pesticide paradox and context dependence are other testing principles (1.3) that concern where defects occur, repeated tests and the choice of approach, not timing.' },

  { id:'f1-011', ch:2, lo:'FL-2.1.2', k:'K1', type:'single', fmt:'incorrect', tier:1, sim:true,
    q:'Which statement is NOT a good testing practice that applies regardless of the SDLC?',
    opts:['Test analysis and design begin in the matching development phase','Testers review work product drafts as soon as they are available','Test levels share identical objectives to keep results comparable','Each development activity has a corresponding test activity'], ans:[2],
    exp:'Syllabus 2.1.2: different test levels have specific and different objectives, which allows testing to be appropriately comprehensive while avoiding redundancy, so sharing identical objectives is not a good practice. The other three statements are listed practices: early test design, early review of drafts and a test activity for each development activity.' },

  { id:'f1-012', ch:2, lo:'FL-2.1.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which concept is supported when testers review drafts of work products as soon as available?',
    opts:['Continuous delivery of releases','Shift left of testing activities','Regression testing after changes','Test automation of regression suites'], ans:[1],
    exp:'Syllabus 2.1.2: testers are involved in reviewing work products as soon as drafts are available, so that this earlier testing and defect detection can support shift left (2.1.5). Continuous delivery, regression testing and test automation are practices that do not follow from reviewing early drafts of work products.' },

  { id:'f1-013', ch:2, lo:'FL-2.1.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'In TDD, ATDD and BDD, when are the tests defined relative to the code?',
    opts:['After the code that satisfies them is written','While the code that satisfies them is reviewed','Before the code that satisfies them is written','After the code that satisfies them is integrated'], ans:[2],
    exp:'Syllabus 2.1.3: in TDD, ATDD and BDD the tests are defined as a means of directing development, so they are defined before the code is written. This is why the approaches implement early testing and follow shift left. Defining tests after writing, reviewing or integrating the code would contradict the test-first idea.' },

  { id:'f1-014', ch:2, lo:'FL-2.1.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What should happen to BDD test cases written in natural language, according to the syllabus?',
    opts:['They are automatically translated into executable tests','They are refactored together with the code after each test run','They are derived from acceptance criteria during system design','They are translated manually into component tests by the author'], ans:[0],
    exp:'Syllabus 2.1.3: BDD test cases written in simple natural language should then be automatically translated into executable tests. Refactoring tests and code is the last TDD step, deriving tests from acceptance criteria during system design is ATDD, and manual translation by the author contradicts the automatic translation stated for BDD.' },

  { id:'f1-015', ch:2, lo:'FL-2.1.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What may happen to tests from TDD, ATDD or BDD after the code is done?',
    opts:['They are discarded because the code now serves as the specification','They are converted into review checklists for the next iteration','They persist as automated tests to protect later code changes','They are archived as manual scripts for the final acceptance'], ans:[2],
    exp:'Syllabus 2.1.3: for all these approaches, tests may persist as automated tests to ensure code quality in future adaptions and refactoring. Discarding them, converting them to review checklists or archiving them as manual scripts for acceptance is not stated and would lose the regression protection the persisting automated tests provide.' },

  { id:'f1-016', ch:2, lo:'FL-2.1.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which kind of development model do TDD, ATDD and BDD support?',
    opts:['A sequential model with phase gates','An iterative development model','A model with testing after coding','A model that relies on throwaway prototypes'], ans:[1],
    exp:'Syllabus 2.1.3: TDD, ATDD and BDD are development approaches that support an iterative development model, because tests are defined before the code and kept for later iterations. A sequential model with phase gates and testing after coding conflict with defining tests first, and a prototype-only model is not mentioned.' },

  { id:'f1-017', ch:3, lo:'FL-3.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'For static analysis, what must a work product have to be analyzed by tools?',
    opts:['An executable build, as in compiled code or deployed services','A baselined version, as in approved plans or signed contracts','An author who can explain it, as in charters or backlog items','A formal structure, as in models, code or text with formal syntax'], ans:[3],
    exp:'Syllabus 3.1.1: for static analysis, work products need a structure against which they can be checked, for example models, code or text with a formal syntax. Being executable, baselined or explained by an author is not required, since static testing examines work products without executing them and does not depend on approval status.' },

  { id:'f1-018', ch:3, lo:'FL-3.1.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which work products can be the subject of a review, according to the syllabus?',
    opts:['Any work product that can be read and understood','Documents that have been baselined and approved','Work products written by people outside the review team','Executable code produced by third-party suppliers'], ans:[0],
    exp:'Syllabus 3.1.1: any work product that can be read and understood can be the subject of a review. Approval status and authorship outside the team are not conditions. Third-party executable code is the syllabus example of a work product that is not appropriate for static testing because it is hard for humans to interpret and legally off limits for tools.' },

  { id:'f1-019', ch:3, lo:'FL-3.2.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Early and frequent stakeholder feedback allows the early communication of what?',
    opts:['Changes in the test team staffing','Deviations from the planned test schedule','Potential problems with product quality','Revised estimates of the test effort'], ans:[2],
    exp:'Syllabus 3.2.1: early and frequent feedback allows the early communication of potential quality problems. Staffing changes, schedule deviations and revised effort estimates are project and test management information (chapter 5) and are not what the syllabus names as the benefit of early feedback from stakeholders.' },

  { id:'f1-020', ch:3, lo:'FL-3.2.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What can happen when stakeholders are little involved during the SDLC?',
    opts:['Reviews might be performed on chunks that are too small','The requirements might be understood and implemented earlier','The product might not meet their original or current vision','The team might focus on features that deliver the most value'], ans:[2],
    exp:'Syllabus 3.2.1: with little stakeholder involvement the product being developed might not meet the stakeholders original or current vision, which can lead to rework, missed deadlines and even project failure. Earlier implementation of requirement changes and a focus on high-value features are benefits of frequent feedback, and small review chunks are a review success factor.' },

  { id:'f1-021', ch:3, lo:'FL-3.2.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'On which features does frequent stakeholder feedback help the team to focus?',
    opts:['Those that are cheapest to test and quickest to implement','Those with the highest value and the greatest effect on risks','Those that were requested first and changed least often','Those that have the most code and the highest complexity'], ans:[1],
    exp:'Syllabus 3.2.1: frequent feedback lets the development team focus on the features that deliver the most value to stakeholders and have the most positive impact on identified risks. Cost to test, request order, code size and complexity are not the criteria the syllabus gives for focusing the team.' },

  { id:'f1-022', ch:3, lo:'FL-3.2.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which person takes overall responsibility for a review and decides who will be involved?',
    opts:['The review leader, as the owner of it','The moderator, as the facilitator of the meeting','The scribe, as the recorder of the meeting','The manager, as the provider of resources'], ans:[0],
    exp:'Syllabus 3.2.3: the review leader takes overall responsibility for the review, such as deciding who will be involved and organizing when and where it takes place. The moderator runs the meeting, the scribe records information, and the manager decides what is to be reviewed and provides resources such as staff and time.' },

  { id:'f1-023', ch:3, lo:'FL-3.2.3', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which review role is responsible for writing and correcting what is being reviewed?',
    opts:['The scribe, as the recorder of the meeting','The moderator, as the facilitator of the meeting','The author, as the creator of the content','The reviewer, as the examiner of the content'], ans:[2],
    exp:'Syllabus 3.2.3: the author creates and fixes the work product under review. The scribe collates anomalies and records review information, the moderator ensures the effective running of review meetings, and the reviewer performs the review by examining the work product, so none of them creates or fixes it.' },

  { id:'f1-024', ch:3, lo:'FL-3.2.5', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Why should reviews be performed on small chunks, according to the syllabus?',
    opts:['So that authors can fix defects during the meeting','So that reviewers do not lose concentration','So that managers can evaluate individual reviewers','So that participants need no time to prepare beforehand'], ans:[1],
    exp:'Syllabus 3.2.5: reviews on small chunks help reviewers keep their concentration during an individual review or the review meeting. Fixing defects in the meeting is not the reason, evaluation of participants should not be an objective of reviews, and providing adequate preparation time to participants is itself a separate success factor.' },

  { id:'f1-025', ch:3, lo:'FL-3.2.5', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Making reviews part of the organizational culture promotes what, according to the syllabus?',
    opts:['Evaluation of the participants','Choice of the most formal review type','Replacement of meetings by tool analysis','Learning and process improvement'], ans:[3],
    exp:'Syllabus 3.2.5: making reviews part of the organizational culture promotes learning and process improvement. Evaluating participants should never be a review objective, the review type should be chosen to suit the objectives and context rather than the most formal one, and replacing meetings with tools is not a listed success factor.' },

  { id:'f1-026', ch:5, lo:'FL-5.1.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Planning that looks ahead to the end of a single iteration deals with which backlog?',
    opts:['The product backlog','The defect backlog','The iteration backlog','The impediment backlog'], ans:[2],
    exp:'Syllabus 5.1.2: iteration planning looks ahead to the end of a single iteration and is concerned with the iteration backlog. Release planning, in contrast, defines and re-defines the product backlog. Defect and impediment backlogs are not what the syllabus relates to iteration planning in this section.' },

  { id:'f1-027', ch:5, lo:'FL-5.1.2', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'During release planning, in which risk-related activity do testers participate?',
    opts:['Detailed risk analysis of each user story in the sprint','Project and quality risk analyses for the release','Residual risk reporting after each iteration','Risk analysis of the operations environment'], ans:[1],
    exp:'Syllabus 5.1.2: testers in release planning participate in project and quality risk analyses. The detailed risk analysis of user stories happens in iteration planning. Residual risk reporting after iterations and risk analysis of the operations environment are not listed tester contributions to release planning in this section.' },

  { id:'f1-028', ch:5, lo:'FL-5.1.6', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What does the top layer of the test pyramid represent?',
    opts:['Complex, high-level end-to-end tests, of which a few are needed','Small, fast tests of single components, of which many are needed','Service tests that check interfaces, of which a few are needed','Manual exploratory tests of new features, of which a few are needed'], ans:[0],
    exp:'Syllabus 5.1.6: the top layer represents complex, high-level end-to-end tests that are generally slower and check a large piece of functionality, so usually just a few are needed. Small, fast tests belong to the bottom layer, where many are needed. Service tests are a middle layer of the original model, and exploratory manual tests are not a pyramid layer.' },

  { id:'f1-029', ch:5, lo:'FL-5.1.6', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which three layers does another popular test pyramid model define?',
    opts:['Unit, system and exploratory tests','Static, dynamic and regression tests','Component, system and acceptance tests','Unit, integration and end-to-end tests'], ans:[3],
    exp:'Syllabus 5.1.6: another popular model defines unit (component) tests, integration (component integration) tests and end-to-end tests, in addition to the original unit, service and UI layers. The other lists mix test levels, test types and test approaches that are not the layers of that model.' },

  { id:'f1-030', ch:5, lo:'FL-5.2.1', k:'K1', type:'single', fmt:'best', tier:1, sim:true,
    q:'Which statement BEST matches the syllabus definition of a risk?',
    opts:['A confirmed defect in a work product that is certain to cause a failure when it is executed','A failure observed during test execution that causes an adverse effect for the users','A deviation from the project plan that causes a delay in the delivery of the product','A potential event, hazard, threat or situation whose occurrence causes an adverse effect'], ans:[3],
    exp:'Syllabus 5.2.1: a risk is a potential event, hazard, threat or situation whose occurrence causes an adverse effect. A confirmed defect and an observed failure have already occurred, so they are not potential events, and a deviation that has already delayed delivery is an occurred problem, not the general definition of a risk.' },

  { id:'f1-031', ch:5, lo:'FL-5.2.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What follows when the level of a risk is higher, according to the syllabus?',
    opts:['Its treatment is more important','Its likelihood reaches the value of one','Its treatment can be postponed','Its impact becomes less harmful'], ans:[0],
    exp:'Syllabus 5.2.1: the risk level, expressed by likelihood and impact, is a measure of the risk, and the higher the risk level the more important is its treatment. Likelihood always stays greater than zero and less than one, postponing treatment contradicts the importance, and a higher level does not mean a less harmful impact.' },

  { id:'f1-032', ch:5, lo:'FL-5.3.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which category of test metrics includes availability, response time and mean time to failure?',
    opts:['Project progress metrics','Product quality metrics','Test progress metrics','Cost metrics for testing'], ans:[1],
    exp:'Syllabus 5.3.1: product quality metrics include availability, response time and mean time to failure. Project progress metrics cover task completion, resource usage and test effort, test progress metrics cover test case implementation and passed or failed cases, and cost metrics cover the cost of testing and the organizational cost of quality.' },

  { id:'f1-033', ch:5, lo:'FL-5.3.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'What are test metrics gathered to show, according to the syllabus?',
    opts:['The progress against the planned schedule and budget','The skill level of the testers in the team','The compliance of the testers with the review process','The personal performance of individual testers'], ans:[0],
    exp:'Syllabus 5.3.1: test metrics are gathered to show progress against the planned test schedule and budget, the current quality of the test object, and the effectiveness of the test activities against objectives or an iteration goal. They are not meant to show tester skills, process compliance or the personal performance of individuals.' },

  { id:'f1-034', ch:6, lo:'FL-6.2.1', k:'K1', type:'single', fmt:'single', tier:1, sim:true,
    q:'Which benefit of test automation relates to measures too complicated for humans to determine?',
    opts:['Greater consistency and repeatability of test runs','Easier access to statistics about test progress','Reduced execution times and faster feedback','More objective assessment, such as of coverage'], ans:[3],
    exp:'Syllabus 6.2: more objective assessment, for example of coverage, and measures that are too complicated for humans to determine are a benefit of automation. Consistency and repeatability prevent simple human errors, easier access to information supports management and reporting, and reduced execution times give earlier defect detection and faster feedback.' }
);
