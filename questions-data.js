const QUESTIONS = Object.freeze([
  {
    "id": 1,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "What is software testing?",
    "options": [
      {
        "label": "A",
        "text": "Only executing the software and checking results"
      },
      {
        "label": "B",
        "text": "The process of evaluating and verifying that a software application works as intended"
      },
      {
        "label": "C",
        "text": "Writing code for applications"
      },
      {
        "label": "D",
        "text": "Designing user interfaces"
      }
    ],
    "answer": "B"
  },
  {
    "id": 2,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Which of the following is NOT an objective of software testing?",
    "options": [
      {
        "label": "A",
        "text": "Find defects before users encounter them"
      },
      {
        "label": "B",
        "text": "Ensure quality in terms of functionality and performance"
      },
      {
        "label": "C",
        "text": "Increase the cost of software development"
      },
      {
        "label": "D",
        "text": "Validate requirements"
      }
    ],
    "answer": "C"
  },
  {
    "id": 3,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Testing answers which of the following questions?",
    "options": [
      {
        "label": "A",
        "text": "Does the software do what it is supposed to do? (Validation)"
      },
      {
        "label": "B",
        "text": "Does it do it correctly without failures? (Verification)"
      },
      {
        "label": "C",
        "text": "Both A and B"
      },
      {
        "label": "D",
        "text": "Neither A nor B"
      }
    ],
    "answer": "C"
  },
  {
    "id": 4,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Which statement about testing is INCORRECT?",
    "options": [
      {
        "label": "A",
        "text": "Testing only consists of running tests and checking results"
      },
      {
        "label": "B",
        "text": "Testing includes test planning and analyzing"
      },
      {
        "label": "C",
        "text": "Testing includes designing and implementing tests"
      },
      {
        "label": "D",
        "text": "Testing includes reporting test progress"
      }
    ],
    "answer": "A"
  },
  {
    "id": 5,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Software testing evaluates the software by considering which attributes?",
    "options": [
      {
        "label": "A",
        "text": "Reliability, Scalability, Portability"
      },
      {
        "label": "B",
        "text": "Re -usability, Usability"
      },
      {
        "label": "C",
        "text": "Both A and B"
      },
      {
        "label": "D",
        "text": "Only Reliability and Usability"
      }
    ],
    "answer": "C"
  },
  {
    "id": 6,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "What is the primary goal of testing?",
    "options": [
      {
        "label": "A",
        "text": "To prove the software has no bugs"
      },
      {
        "label": "B",
        "text": "To identify defects and reduce the risk of failures"
      },
      {
        "label": "C",
        "text": "To delay the project timeline"
      },
      {
        "label": "D",
        "text": "To increase development costs"
      }
    ],
    "answer": "B"
  },
  {
    "id": 7,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Which of the following is a typical objective of testing?",
    "options": [
      {
        "label": "A",
        "text": "To evaluate work products such as requirements and design"
      },
      {
        "label": "B",
        "text": "To verify all specified requirements have been fulfilled"
      },
      {
        "label": "C",
        "text": "To reduce the level of risk of insufficient software quality"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 8,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Testing may be required to meet:",
    "options": [
      {
        "label": "A",
        "text": "Contractual requirements"
      },
      {
        "label": "B",
        "text": "Legal requirements"
      },
      {
        "label": "C",
        "text": "Industry -specific standards"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 9,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "What does \"validation\" mean in testing?",
    "options": [
      {
        "label": "A",
        "text": "Checking if the software meets business and user expectations"
      },
      {
        "label": "B",
        "text": "Building the software correctly"
      },
      {
        "label": "C",
        "text": "Debugging the code"
      },
      {
        "label": "D",
        "text": "Writing test cases"
      }
    ],
    "answer": "A"
  },
  {
    "id": 10,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "What does \"verification\" mean in testing?",
    "options": [
      {
        "label": "A",
        "text": "Checking if software does what it should do correctly and consistently"
      },
      {
        "label": "B",
        "text": "Running user acceptance tests"
      },
      {
        "label": "C",
        "text": "Deploying software to production"
      },
      {
        "label": "D",
        "text": "Writing requirements"
      }
    ],
    "answer": "A"
  },
  {
    "id": 11,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "A common misperception about testing is:",
    "options": [
      {
        "label": "A",
        "text": "It includes test planning"
      },
      {
        "label": "B",
        "text": "It only consists of running tests"
      },
      {
        "label": "C",
        "text": "It involves many activities"
      },
      {
        "label": "D",
        "text": "It requires test design"
      }
    ],
    "answer": "B"
  },
  {
    "id": 12,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Which is NOT part of the test process?",
    "options": [
      {
        "label": "A",
        "text": "Test planning"
      },
      {
        "label": "B",
        "text": "Test execution"
      },
      {
        "label": "C",
        "text": "Software development"
      },
      {
        "label": "D",
        "text": "Reporting test results"
      }
    ],
    "answer": "C"
  },
  {
    "id": 13,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "What is one benefit of testing before deployment?",
    "options": [
      {
        "label": "A",
        "text": "Prevent costly errors after release"
      },
      {
        "label": "B",
        "text": "Increase the number of bugs"
      },
      {
        "label": "C",
        "text": "Slow down development"
      },
      {
        "label": "D",
        "text": "Eliminate all testing needs"
      }
    ],
    "answer": "A"
  },
  {
    "id": 14,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Testing helps ensure a product is:",
    "options": [
      {
        "label": "A",
        "text": "Reliable and secure"
      },
      {
        "label": "B",
        "text": "Meets user requirements"
      },
      {
        "label": "C",
        "text": "Released on time"
      },
      {
        "label": "D",
        "text": "Both A and B"
      }
    ],
    "answer": "D"
  },
  {
    "id": 15,
    "section": "Section 1: General Introduction to Software Testing (Q1 -Q15)",
    "prompt": "Which attribute is NOT typically evaluated in software testing?",
    "options": [
      {
        "label": "A",
        "text": "Scalability"
      },
      {
        "label": "B",
        "text": "Developer salary"
      },
      {
        "label": "C",
        "text": "Portability"
      },
      {
        "label": "D",
        "text": "Usability"
      }
    ],
    "answer": "B"
  },
  {
    "id": 16,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "What is the difference between testing and debugging?",
    "options": [
      {
        "label": "A",
        "text": "Testing finds failures; debugging fixes defects"
      },
      {
        "label": "B",
        "text": "Testing and debugging are the same"
      },
      {
        "label": "C",
        "text": "Debugging finds failures; testing fixes them"
      },
      {
        "label": "D",
        "text": "Neither finds nor fixes issues"
      }
    ],
    "answer": "A"
  },
  {
    "id": 17,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Who is typically responsible for debugging?",
    "options": [
      {
        "label": "A",
        "text": "Testers"
      },
      {
        "label": "B",
        "text": "Developers"
      },
      {
        "label": "C",
        "text": "Project managers"
      },
      {
        "label": "D",
        "text": "End users"
      }
    ],
    "answer": "B"
  },
  {
    "id": 18,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "In Agile development, testers may be involved in:",
    "options": [
      {
        "label": "A",
        "text": "Only test execution"
      },
      {
        "label": "B",
        "text": "Debugging and component testing"
      },
      {
        "label": "C",
        "text": "Only documentation"
      },
      {
        "label": "D",
        "text": "None of the above"
      }
    ],
    "answer": "B"
  },
  {
    "id": 19,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Confirmation testing is performed:",
    "options": [
      {
        "label": "A",
        "text": "After debugging to check if fixes resolved defects"
      },
      {
        "label": "B",
        "text": "Before any testing begins"
      },
      {
        "label": "C",
        "text": "Only by developers"
      },
      {
        "label": "D",
        "text": "To create new bugs"
      }
    ],
    "answer": "A"
  },
  {
    "id": 20,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Why is testing necessary?",
    "options": [
      {
        "label": "A",
        "text": "To reduce risk of failure during operation"
      },
      {
        "label": "B",
        "text": "To meet contractual or legal requirements"
      },
      {
        "label": "C",
        "text": "To improve software quality"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 21,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Having testers involved in requirements reviews can:",
    "options": [
      {
        "label": "A",
        "text": "Detect defects early in requirements"
      },
      {
        "label": "B",
        "text": "Increase development time unnecessarily"
      },
      {
        "label": "C",
        "text": "Create more bugs"
      },
      {
        "label": "D",
        "text": "Eliminate the need for testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 22,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Working closely with developers while code is under development:",
    "options": [
      {
        "label": "A",
        "text": "Increases understanding of code and how to test it"
      },
      {
        "label": "B",
        "text": "Reduces risk of defects"
      },
      {
        "label": "C",
        "text": "Both A and B"
      },
      {
        "label": "D",
        "text": "Has no benefit"
      }
    ],
    "answer": "C"
  },
  {
    "id": 23,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Verifying and validating software prior to release:",
    "options": [
      {
        "label": "A",
        "text": "Detects failures that might be missed"
      },
      {
        "label": "B",
        "text": "Supports debugging process"
      },
      {
        "label": "C",
        "text": "Increases likelihood software meets stakeholder needs"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 24,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Early defect detection:",
    "options": [
      {
        "label": "A",
        "text": "Increases rework costs"
      },
      {
        "label": "B",
        "text": "Reduces rework costs"
      },
      {
        "label": "C",
        "text": "Has no impact on costs"
      },
      {
        "label": "D",
        "text": "Only benefits small projects"
      }
    ],
    "answer": "B"
  },
  {
    "id": 25,
    "section": "Section 2: Testing Objectives & Fundamentals (Q16 -Q25)",
    "prompt": "Testing contributions to success include:",
    "options": [
      {
        "label": "A",
        "text": "Detecting design defects early"
      },
      {
        "label": "B",
        "text": "Improving understanding between testers and developers"
      },
      {
        "label": "C",
        "text": "Supporting stakeholder decision -making"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 26,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "What is an ERROR in software testing?",
    "options": [
      {
        "label": "A",
        "text": "A problem in the code"
      },
      {
        "label": "B",
        "text": "A human mistake made during development"
      },
      {
        "label": "C",
        "text": "When software crashes"
      },
      {
        "label": "D",
        "text": "A test case failure"
      }
    ],
    "answer": "B"
  },
  {
    "id": 27,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "What is a DEFECT?",
    "options": [
      {
        "label": "A",
        "text": "A human mistake"
      },
      {
        "label": "B",
        "text": "An imperfection in the software arising from an error"
      },
      {
        "label": "C",
        "text": "When software behaves unexpectedly during execution"
      },
      {
        "label": "D",
        "text": "A successful test"
      }
    ],
    "answer": "B"
  },
  {
    "id": 28,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "What is a FAILURE?",
    "options": [
      {
        "label": "A",
        "text": "A mistake made by a developer"
      },
      {
        "label": "B",
        "text": "A bug in the code"
      },
      {
        "label": "C",
        "text": "When software behaves unexpectedly during execution"
      },
      {
        "label": "D",
        "text": "A requirement document"
      }
    ],
    "answer": "C"
  },
  {
    "id": 29,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "A defect is also called:",
    "options": [
      {
        "label": "A",
        "text": "Bug"
      },
      {
        "label": "B",
        "text": "Fault"
      },
      {
        "label": "C",
        "text": "Both A and B"
      },
      {
        "label": "D",
        "text": "Error"
      }
    ],
    "answer": "C"
  },
  {
    "id": 30,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "What causes a failure?",
    "options": [
      {
        "label": "A",
        "text": "When a defect is triggered during runtime"
      },
      {
        "label": "B",
        "text": "Poor project planning"
      },
      {
        "label": "C",
        "text": "Lack of testers"
      },
      {
        "label": "D",
        "text": "User mistakes only"
      }
    ],
    "answer": "A"
  },
  {
    "id": 31,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "The sequence from mistake to failure is:",
    "options": [
      {
        "label": "A",
        "text": "Error -> Defect -> Failure"
      },
      {
        "label": "B",
        "text": "Failure -> Defect -> Error"
      },
      {
        "label": "C",
        "text": "Defect -> Error -> Failure"
      },
      {
        "label": "D",
        "text": "Error -> Failure -> Defect"
      }
    ],
    "answer": "A"
  },
  {
    "id": 32,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "Example: Developer misunderstands a formula - this is an:",
    "options": [
      {
        "label": "A",
        "text": "Error"
      },
      {
        "label": "B",
        "text": "Defect"
      },
      {
        "label": "C",
        "text": "Failure"
      },
      {
        "label": "D",
        "text": "Bug"
      }
    ],
    "answer": "A"
  },
  {
    "id": 33,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "Example: Incorrect code implements wrong formula - this is a:",
    "options": [
      {
        "label": "A",
        "text": "Error"
      },
      {
        "label": "B",
        "text": "Defect"
      },
      {
        "label": "C",
        "text": "Failure"
      },
      {
        "label": "D",
        "text": "Verification"
      }
    ],
    "answer": "B"
  },
  {
    "id": 34,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "Example: Application gives wrong output when run - this is a:",
    "options": [
      {
        "label": "A",
        "text": "Error"
      },
      {
        "label": "B",
        "text": "Defect"
      },
      {
        "label": "C",
        "text": "Failure"
      },
      {
        "label": "D",
        "text": "Validation"
      }
    ],
    "answer": "C"
  },
  {
    "id": 35,
    "section": "Section 3: Errors, Defects, and Failures (Q26 -Q35)",
    "prompt": "Where can defects occur?",
    "options": [
      {
        "label": "A",
        "text": "Requirements, database, code"
      },
      {
        "label": "B",
        "text": "Design documents"
      },
      {
        "label": "C",
        "text": "Configuration files"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 36,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Manual testing is:",
    "options": [
      {
        "label": "A",
        "text": "Checking functionality without automation tools"
      },
      {
        "label": "B",
        "text": "Always faster than automated testing"
      },
      {
        "label": "C",
        "text": "Not useful in modern development"
      },
      {
        "label": "D",
        "text": "Only for mobile applications"
      }
    ],
    "answer": "A"
  },
  {
    "id": 37,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "White box testing is also called:",
    "options": [
      {
        "label": "A",
        "text": "Glass testing or open box testing"
      },
      {
        "label": "B",
        "text": "Black box testing"
      },
      {
        "label": "C",
        "text": "User testing"
      },
      {
        "label": "D",
        "text": "Acceptance testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 38,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "In white box testing, the tester needs:",
    "options": [
      {
        "label": "A",
        "text": "No knowledge of code"
      },
      {
        "label": "B",
        "text": "Knowledge of internal working of the code"
      },
      {
        "label": "C",
        "text": "Only user requirements"
      },
      {
        "label": "D",
        "text": "Marketing information"
      }
    ],
    "answer": "B"
  },
  {
    "id": 39,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Main objectives of white box testing include:",
    "options": [
      {
        "label": "A",
        "text": "Code coverage"
      },
      {
        "label": "B",
        "text": "Error detection"
      },
      {
        "label": "C",
        "text": "Optimization"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 40,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Which is a white box testing technique?",
    "options": [
      {
        "label": "A",
        "text": "Statement coverage"
      },
      {
        "label": "B",
        "text": "Branch coverage"
      },
      {
        "label": "C",
        "text": "Path coverage"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 41,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "In black box testing, the tester:",
    "options": [
      {
        "label": "A",
        "text": "Knows only inputs and expected outputs"
      },
      {
        "label": "B",
        "text": "Examines the programming code"
      },
      {
        "label": "C",
        "text": "Must be a developer"
      },
      {
        "label": "D",
        "text": "Needs source code access"
      }
    ],
    "answer": "A"
  },
  {
    "id": 42,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Advantage of black box testing:",
    "options": [
      {
        "label": "A",
        "text": "Tester doesn't need programming skills"
      },
      {
        "label": "B",
        "text": "Tests from user's point of view"
      },
      {
        "label": "C",
        "text": "Test cases are easily repeatable"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 43,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Disadvantage of black box testing:",
    "options": [
      {
        "label": "A",
        "text": "Possibility of repeating tests"
      },
      {
        "label": "B",
        "text": "Difficult without clear specifications"
      },
      {
        "label": "C",
        "text": "Some programs may not be tested"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 44,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Gray box testing is:",
    "options": [
      {
        "label": "A",
        "text": "Combination of black box and white box testing"
      },
      {
        "label": "B",
        "text": "Only for mobile apps"
      },
      {
        "label": "C",
        "text": "Same as black box testing"
      },
      {
        "label": "D",
        "text": "Not a real testing type"
      }
    ],
    "answer": "A"
  },
  {
    "id": 45,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "In gray box testing, internal structure is:",
    "options": [
      {
        "label": "A",
        "text": "Fully known"
      },
      {
        "label": "B",
        "text": "Partially known"
      },
      {
        "label": "C",
        "text": "Unknown"
      },
      {
        "label": "D",
        "text": "Not relevant"
      }
    ],
    "answer": "B"
  },
  {
    "id": 46,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Gray box testing commonly focuses on:",
    "options": [
      {
        "label": "A",
        "text": "Context -specific errors in web systems"
      },
      {
        "label": "B",
        "text": "Only database issues"
      },
      {
        "label": "C",
        "text": "Hardware problems"
      },
      {
        "label": "D",
        "text": "Network speed"
      }
    ],
    "answer": "A"
  },
  {
    "id": 47,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "An objective of gray box testing is:",
    "options": [
      {
        "label": "A",
        "text": "Combine advantages of black and white box testing"
      },
      {
        "label": "B",
        "text": "Improve overall product quality"
      },
      {
        "label": "C",
        "text": "Test from user point of view"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 48,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Loop testing in white box includes testing:",
    "options": [
      {
        "label": "A",
        "text": "Simple loops"
      },
      {
        "label": "B",
        "text": "Nested loops"
      },
      {
        "label": "C",
        "text": "Concatenated loops"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 49,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "For simple loops, you should test:",
    "options": [
      {
        "label": "A",
        "text": "Skip loop entirely"
      },
      {
        "label": "B",
        "text": "Go once, twice through loop"
      },
      {
        "label": "C",
        "text": "Go n -1, n, n+1 times if max=n"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 50,
    "section": "Section 4: Testing Types & Approaches (Q36 -Q50)",
    "prompt": "Which is NOT a manual testing type?",
    "options": [
      {
        "label": "A",
        "text": "White box testing"
      },
      {
        "label": "B",
        "text": "Black box testing"
      },
      {
        "label": "C",
        "text": "Automated regression testing"
      },
      {
        "label": "D",
        "text": "Gray box testing"
      }
    ],
    "answer": "C"
  },
  {
    "id": 51,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "A test scenario is:",
    "options": [
      {
        "label": "A",
        "text": "A specific possibility to check functionality"
      },
      {
        "label": "B",
        "text": "Same as a test case"
      },
      {
        "label": "C",
        "text": "Not needed in testing"
      },
      {
        "label": "D",
        "text": "Only for unit testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 52,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "For \"Check login functionality\", which is a test case?",
    "options": [
      {
        "label": "A",
        "text": "Check response on valid credentials"
      },
      {
        "label": "B",
        "text": "Check response on invalid credentials"
      },
      {
        "label": "C",
        "text": "Check response on empty values"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 53,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "Test steps are:",
    "options": [
      {
        "label": "A",
        "text": "Specific actions to execute the test case"
      },
      {
        "label": "B",
        "text": "Optional in testing"
      },
      {
        "label": "C",
        "text": "Only for automated tests"
      },
      {
        "label": "D",
        "text": "Same as expected results"
      }
    ],
    "answer": "A"
  },
  {
    "id": 54,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "Pre -conditions are:",
    "options": [
      {
        "label": "A",
        "text": "Conditions that must be met before test execution"
      },
      {
        "label": "B",
        "text": "Same as post -conditions"
      },
      {
        "label": "C",
        "text": "Not important"
      },
      {
        "label": "D",
        "text": "Only for system testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 55,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "Post -conditions are:",
    "options": [
      {
        "label": "A",
        "text": "State of system after test execution"
      },
      {
        "label": "B",
        "text": "Same as pre -conditions"
      },
      {
        "label": "C",
        "text": "Not documented"
      },
      {
        "label": "D",
        "text": "Only for integration testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 56,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "A test case is marked as PASSED when:",
    "options": [
      {
        "label": "A",
        "text": "Actual result equals expected result"
      },
      {
        "label": "B",
        "text": "Actual result differs from expected result"
      },
      {
        "label": "C",
        "text": "No test steps executed"
      },
      {
        "label": "D",
        "text": "Developer approves it"
      }
    ],
    "answer": "A"
  },
  {
    "id": 57,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "First step in designing test cases:",
    "options": [
      {
        "label": "A",
        "text": "Understand requirements"
      },
      {
        "label": "B",
        "text": "Write code"
      },
      {
        "label": "C",
        "text": "Deploy software"
      },
      {
        "label": "D",
        "text": "Train users"
      }
    ],
    "answer": "A"
  },
  {
    "id": 58,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "Equivalence Partitioning involves:",
    "options": [
      {
        "label": "A",
        "text": "Dividing inputs into valid/invalid partitions"
      },
      {
        "label": "B",
        "text": "Testing all possible inputs"
      },
      {
        "label": "C",
        "text": "Only testing valid inputs"
      },
      {
        "label": "D",
        "text": "Ignoring boundary values"
      }
    ],
    "answer": "A"
  },
  {
    "id": 59,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "Boundary Value Analysis tests:",
    "options": [
      {
        "label": "A",
        "text": "At edges: min, max, just inside/outside"
      },
      {
        "label": "B",
        "text": "Only middle values"
      },
      {
        "label": "C",
        "text": "Random values"
      },
      {
        "label": "D",
        "text": "Only invalid values"
      }
    ],
    "answer": "A"
  },
  {
    "id": 60,
    "section": "Section 5: Test Cases & Design (Q51 -Q60)",
    "prompt": "Decision Table technique is used for:",
    "options": [
      {
        "label": "A",
        "text": "Combining multiple conditions logically"
      },
      {
        "label": "B",
        "text": "Only binary decisions"
      },
      {
        "label": "C",
        "text": "Testing loops"
      },
      {
        "label": "D",
        "text": "Performance testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 61,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "STLC stands for:",
    "options": [
      {
        "label": "A",
        "text": "Software Testing Life Cycle"
      },
      {
        "label": "B",
        "text": "System Testing Life Cycle"
      },
      {
        "label": "C",
        "text": "Simple Testing Life Cycle"
      },
      {
        "label": "D",
        "text": "Standard Testing Life Cycle"
      }
    ],
    "answer": "A"
  },
  {
    "id": 62,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "How many main phases are in STLC?",
    "options": [
      {
        "label": "A",
        "text": "4"
      },
      {
        "label": "B",
        "text": "5"
      },
      {
        "label": "C",
        "text": "6"
      },
      {
        "label": "D",
        "text": "7"
      }
    ],
    "answer": "C"
  },
  {
    "id": 63,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "The first phase of STLC is:",
    "options": [
      {
        "label": "A",
        "text": "Requirement Analysis"
      },
      {
        "label": "B",
        "text": "Test Planning"
      },
      {
        "label": "C",
        "text": "Test Execution"
      },
      {
        "label": "D",
        "text": "Test Closure"
      }
    ],
    "answer": "A"
  },
  {
    "id": 64,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "What is the goal of Requirement Analysis phase?",
    "options": [
      {
        "label": "A",
        "text": "Understand expected output from product"
      },
      {
        "label": "B",
        "text": "Identify blind spots in specifications"
      },
      {
        "label": "C",
        "text": "Determine automated testing feasibility"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 65,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "Test Planning phase aims to:",
    "options": [
      {
        "label": "A",
        "text": "Create a plan for testing activities"
      },
      {
        "label": "B",
        "text": "Estimate time and efforts"
      },
      {
        "label": "C",
        "text": "Select appropriate tools"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 66,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "Deliverable of Test Planning phase includes:",
    "options": [
      {
        "label": "A",
        "text": "Test strategy"
      },
      {
        "label": "B",
        "text": "Risk analysis"
      },
      {
        "label": "C",
        "text": "Effort estimation"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 67,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "Test Case Development phase deliverables include:",
    "options": [
      {
        "label": "A",
        "text": "Test cases and test data"
      },
      {
        "label": "B",
        "text": "Defect reports"
      },
      {
        "label": "C",
        "text": "Test metrics"
      },
      {
        "label": "D",
        "text": "Environment setup"
      }
    ],
    "answer": "A"
  },
  {
    "id": 68,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "In Test Execution phase, you should:",
    "options": [
      {
        "label": "A",
        "text": "Execute tests as specified in test plan"
      },
      {
        "label": "B",
        "text": "Log defects"
      },
      {
        "label": "C",
        "text": "Retest defective modules"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 69,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "The last phase of STLC is:",
    "options": [
      {
        "label": "A",
        "text": "Test Planning"
      },
      {
        "label": "B",
        "text": "Test Execution"
      },
      {
        "label": "C",
        "text": "Test Closure"
      },
      {
        "label": "D",
        "text": "Test Design"
      }
    ],
    "answer": "C"
  },
  {
    "id": 70,
    "section": "Section 6: Software Testing Life Cycle - STLC (Q61 -Q70)",
    "prompt": "Test Closure phase deliverables include:",
    "options": [
      {
        "label": "A",
        "text": "Test metrics"
      },
      {
        "label": "B",
        "text": "Test closure report"
      },
      {
        "label": "C",
        "text": "Both A and B"
      },
      {
        "label": "D",
        "text": "Test cases"
      }
    ],
    "answer": "C"
  },
  {
    "id": 71,
    "section": "Section 7: Control Flow & White Box Testing (Q71 -Q75)",
    "prompt": "Control flow graph (CFG) is used in:",
    "options": [
      {
        "label": "A",
        "text": "White box testing"
      },
      {
        "label": "B",
        "text": "Black box testing"
      },
      {
        "label": "C",
        "text": "User acceptance testing"
      },
      {
        "label": "D",
        "text": "Performance testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 72,
    "section": "Section 7: Control Flow & White Box Testing (Q71 -Q75)",
    "prompt": "Elements of control flow graph include:",
    "options": [
      {
        "label": "A",
        "text": "Statement nodes"
      },
      {
        "label": "B",
        "text": "Predicate nodes"
      },
      {
        "label": "C",
        "text": "Edges showing flow of control"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 73,
    "section": "Section 7: Control Flow & White Box Testing (Q71 -Q75)",
    "prompt": "Statement coverage means:",
    "options": [
      {
        "label": "A",
        "text": "Execute each statement at least once"
      },
      {
        "label": "B",
        "text": "Execute each branch twice"
      },
      {
        "label": "C",
        "text": "Test all loops"
      },
      {
        "label": "D",
        "text": "Test only error paths"
      }
    ],
    "answer": "A"
  },
  {
    "id": 74,
    "section": "Section 7: Control Flow & White Box Testing (Q71 -Q75)",
    "prompt": "Branch coverage requires:",
    "options": [
      {
        "label": "A",
        "text": "Testing true and false branches of decisions"
      },
      {
        "label": "B",
        "text": "Only testing true branches"
      },
      {
        "label": "C",
        "text": "Ignoring loop conditions"
      },
      {
        "label": "D",
        "text": "Testing only main path"
      }
    ],
    "answer": "A"
  },
  {
    "id": 75,
    "section": "Section 7: Control Flow & White Box Testing (Q71 -Q75)",
    "prompt": "Branch coverage implies statement coverage because:",
    "options": [
      {
        "label": "A",
        "text": "Modern languages have no goto statements"
      },
      {
        "label": "B",
        "text": "Branches include all statements"
      },
      {
        "label": "C",
        "text": "It's the same thing"
      },
      {
        "label": "D",
        "text": "Statement coverage is obsolete"
      }
    ],
    "answer": "A"
  },
  {
    "id": 76,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Static testing involves:",
    "options": [
      {
        "label": "A",
        "text": "Evaluating work products without executing code"
      },
      {
        "label": "B",
        "text": "Running the software"
      },
      {
        "label": "C",
        "text": "Performance testing"
      },
      {
        "label": "D",
        "text": "Load testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 77,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Goal of static testing is to:",
    "options": [
      {
        "label": "A",
        "text": "Find defects early to reduce cost and risk"
      },
      {
        "label": "B",
        "text": "Execute all test cases"
      },
      {
        "label": "C",
        "text": "Deploy software"
      },
      {
        "label": "D",
        "text": "Train users"
      }
    ],
    "answer": "A"
  },
  {
    "id": 78,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Static testing techniques include:",
    "options": [
      {
        "label": "A",
        "text": "Reviews and walkthroughs"
      },
      {
        "label": "B",
        "text": "Inspections"
      },
      {
        "label": "C",
        "text": "Static analysis tools"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 79,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "What can be tested statically?",
    "options": [
      {
        "label": "A",
        "text": "Requirements and design documents"
      },
      {
        "label": "B",
        "text": "Source code"
      },
      {
        "label": "C",
        "text": "Test cases"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 80,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "An informal review is:",
    "options": [
      {
        "label": "A",
        "text": "Unstructured peer feedback"
      },
      {
        "label": "B",
        "text": "Highly formal with checklists"
      },
      {
        "label": "C",
        "text": "Always automated"
      },
      {
        "label": "D",
        "text": "Not part of static testing"
      }
    ],
    "answer": "A"
  },
  {
    "id": 81,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "A formal review includes:",
    "options": [
      {
        "label": "A",
        "text": "Planned, documented reviews with agenda"
      },
      {
        "label": "B",
        "text": "Defined roles and exit criteria"
      },
      {
        "label": "C",
        "text": "Meeting minutes and defect list"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 82,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Inspection is:",
    "options": [
      {
        "label": "A",
        "text": "Highly formal review with defined steps"
      },
      {
        "label": "B",
        "text": "Informal chat"
      },
      {
        "label": "C",
        "text": "Only for code"
      },
      {
        "label": "D",
        "text": "Not a static technique"
      }
    ],
    "answer": "A"
  },
  {
    "id": 83,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Walkthrough is:",
    "options": [
      {
        "label": "A",
        "text": "Author -led tour of work product"
      },
      {
        "label": "B",
        "text": "Automated testing"
      },
      {
        "label": "C",
        "text": "Performance testing"
      },
      {
        "label": "D",
        "text": "Same as inspection"
      }
    ],
    "answer": "A"
  },
  {
    "id": 84,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Advantage of static testing:",
    "options": [
      {
        "label": "A",
        "text": "Finds defects early, reducing rework costs"
      },
      {
        "label": "B",
        "text": "Improves code maintainability"
      },
      {
        "label": "C",
        "text": "Enforces standards"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 85,
    "section": "Section 8: Static Testing & Techniques (Q76 -Q85)",
    "prompt": "Disadvantage of static testing:",
    "options": [
      {
        "label": "A",
        "text": "Time consuming and manual"
      },
      {
        "label": "B",
        "text": "Doesn't find runtime vulnerabilities"
      },
      {
        "label": "C",
        "text": "Requires trained staff"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 86,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Dynamic testing requires:",
    "options": [
      {
        "label": "A",
        "text": "Executing the code"
      },
      {
        "label": "B",
        "text": "Only reviewing documents"
      },
      {
        "label": "C",
        "text": "No test data"
      },
      {
        "label": "D",
        "text": "Static analysis"
      }
    ],
    "answer": "A"
  },
  {
    "id": 87,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Types of dynamic testing include:",
    "options": [
      {
        "label": "A",
        "text": "Unit testing"
      },
      {
        "label": "B",
        "text": "Integration testing"
      },
      {
        "label": "C",
        "text": "System and acceptance testing"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 88,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Unit testing focuses on:",
    "options": [
      {
        "label": "A",
        "text": "Individual components or functions"
      },
      {
        "label": "B",
        "text": "Complete system"
      },
      {
        "label": "C",
        "text": "User acceptance"
      },
      {
        "label": "D",
        "text": "Integration points"
      }
    ],
    "answer": "A"
  },
  {
    "id": 89,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Integration testing verifies:",
    "options": [
      {
        "label": "A",
        "text": "Interaction between integrated components"
      },
      {
        "label": "B",
        "text": "Only individual units"
      },
      {
        "label": "C",
        "text": "User interface only"
      },
      {
        "label": "D",
        "text": "Database only"
      }
    ],
    "answer": "A"
  },
  {
    "id": 90,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Acceptance testing validates:",
    "options": [
      {
        "label": "A",
        "text": "Software against business requirements"
      },
      {
        "label": "B",
        "text": "Code syntax"
      },
      {
        "label": "C",
        "text": "Performance only"
      },
      {
        "label": "D",
        "text": "Security only"
      }
    ],
    "answer": "A"
  },
  {
    "id": 91,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Dynamic testing can be:",
    "options": [
      {
        "label": "A",
        "text": "Manual or automated"
      },
      {
        "label": "B",
        "text": "Only manual"
      },
      {
        "label": "C",
        "text": "Only automated"
      },
      {
        "label": "D",
        "text": "Neither manual nor automated"
      }
    ],
    "answer": "A"
  },
  {
    "id": 92,
    "section": "Section 9: Dynamic Testing (Q86 -Q92)",
    "prompt": "Benefit of dynamic testing:",
    "options": [
      {
        "label": "A",
        "text": "Detects actual runtime errors"
      },
      {
        "label": "B",
        "text": "Improves performance understanding"
      },
      {
        "label": "C",
        "text": "Validates real -world scenarios"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 93,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Test management is concerned with:",
    "options": [
      {
        "label": "A",
        "text": "Test resource management"
      },
      {
        "label": "B",
        "text": "Test environment management"
      },
      {
        "label": "C",
        "text": "Both A and B"
      },
      {
        "label": "D",
        "text": "Only documentation"
      }
    ],
    "answer": "C"
  },
  {
    "id": 94,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Key elements of test management include:",
    "options": [
      {
        "label": "A",
        "text": "Test organization and planning"
      },
      {
        "label": "B",
        "text": "Test monitoring and quality assurance"
      },
      {
        "label": "C",
        "text": "Detailed test design"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 95,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "A test manager's responsibilities include:",
    "options": [
      {
        "label": "A",
        "text": "Making test strategies"
      },
      {
        "label": "B",
        "text": "Interacting with customers on quality"
      },
      {
        "label": "C",
        "text": "Obtaining testing resources"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 96,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Test engineers are responsible for:",
    "options": [
      {
        "label": "A",
        "text": "Designing test cases"
      },
      {
        "label": "B",
        "text": "Developing test tools"
      },
      {
        "label": "C",
        "text": "Preparing test environment"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 97,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Product risks involve:",
    "options": [
      {
        "label": "A",
        "text": "Work product failing to satisfy user needs"
      },
      {
        "label": "B",
        "text": "Project delays"
      },
      {
        "label": "C",
        "text": "Budget overruns"
      },
      {
        "label": "D",
        "text": "Staff turnover"
      }
    ],
    "answer": "A"
  },
  {
    "id": 98,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Project risks involve:",
    "options": [
      {
        "label": "A",
        "text": "Situations negatively affecting project objectives"
      },
      {
        "label": "B",
        "text": "Software not performing intended functions"
      },
      {
        "label": "C",
        "text": "Poor user experience"
      },
      {
        "label": "D",
        "text": "System architecture issues"
      }
    ],
    "answer": "A"
  },
  {
    "id": 99,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Examples of product risks include:",
    "options": [
      {
        "label": "A",
        "text": "Software might not perform intended functions"
      },
      {
        "label": "B",
        "text": "Insufficient response times"
      },
      {
        "label": "C",
        "text": "Poor user experience"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  },
  {
    "id": 100,
    "section": "Section 10: Test Management (Q93 -Q100)",
    "prompt": "Examples of project risks include:",
    "options": [
      {
        "label": "A",
        "text": "Organizational and political issues"
      },
      {
        "label": "B",
        "text": "Technical and supplier issues"
      },
      {
        "label": "C",
        "text": "Project schedule issues"
      },
      {
        "label": "D",
        "text": "All of the above"
      }
    ],
    "answer": "D"
  }
]);
window.QUESTIONS = QUESTIONS;
