// ============================================================
// 1. AUTHENTIC VERIFIED PYQ DATABASE (PRE-SEEDED + LOCALSTORAGE)
// ============================================================
const DEFAULT_PYQ_BANK = [
  // --- GATE 2007 CS (Authentic from 2007_CS.pdf) ---
  {
    id: 'CS_2007_Q1', exam: 'CS', year: 2007, qNo: 1, subject: 'Engineering Mathematics', topic: 'Calculus',
    type: 'MCQ', marks: 1,
    text: 'Consider the following two statements about the function f(x) = |x|:\nP. f(x) is continuous for all real values of x\nQ. f(x) is differentiable for all real values of x\nWhich of the following is TRUE?',
    options: { A: 'P is true and Q is false.', B: 'P is false and Q is true.', C: 'Both P and Q are true.', D: 'Both P and Q are false.' },
    answer: ['A'], source: '2007_CS.pdf (Page 2)',
    solution: 'f(x) = |x| is continuous everywhere on R, but has a sharp corner at x = 0 so it is not differentiable at x = 0.'
  },
  {
    id: 'CS_2007_Q2', exam: 'CS', year: 2007, qNo: 2, subject: 'Discrete Mathematics', topic: 'Relations',
    type: 'MCQ', marks: 1,
    text: 'Let S be a set of n elements. The number of ordered pairs in the largest and the smallest equivalence relations on S are:',
    options: { A: 'n and n', B: 'n² and n', C: 'n² and 0', D: 'n and 1' },
    answer: ['B'], source: '2007_CS.pdf (Page 2)',
    solution: 'The universal relation S × S has n² pairs (largest). The identity relation {(x,x) | x ∈ S} has n pairs (smallest).'
  },
  {
    id: 'CS_2007_Q14', exam: 'CS', year: 2007, qNo: 14, subject: 'Algorithms', topic: 'Sorting',
    type: 'MCQ', marks: 1,
    text: 'Which of the following sorting algorithms has the lowest worst-case complexity?',
    options: { A: 'Merge sort', B: 'Bubble sort', C: 'Quick sort', D: 'Selection sort' },
    answer: ['A'], source: '2007_CS.pdf (Page 3)',
    solution: 'Merge sort guarantees O(n log n) in worst case, whereas Bubble, Quick, and Selection sort are O(n²) in worst case.'
  },

  // --- GATE 2008 CS (Authentic from 2008_CS.pdf) ---
  {
    id: 'CS_2008_Q1', exam: 'CS', year: 2008, qNo: 1, subject: 'Engineering Mathematics', topic: 'Limits',
    type: 'MCQ', marks: 1,
    text: 'lim (x → ∞) (x - sin x) / (x + cos x) equals:',
    options: { A: '1', B: '-1', C: '∞', D: '-∞' },
    answer: ['A'], source: '2008_CS.pdf (Page 2)',
    solution: 'Divide numerator and denominator by x: (1 - (sin x)/x) / (1 + (cos x)/x). Since sin x and cos x are bounded, both fractions → 0 as x → ∞, yielding 1.'
  },
  {
    id: 'CS_2008_Q17', exam: 'CS', year: 2008, qNo: 17, subject: 'Computer Networks', topic: 'Sockets & TCP',
    type: 'MCQ', marks: 1,
    text: 'Which of the following system calls results in the sending of SYN packets?',
    options: { A: 'socket', B: 'bind', C: 'listen', D: 'connect' },
    answer: ['D'], source: '2008_CS.pdf (Page 4)',
    solution: 'connect() initiates the TCP three-way handshake by transmitting the initial SYN segment.'
  },

  // --- GATE 2009 CS (Authentic from 2009_CS.pdf) ---
  {
    id: 'CS_2009_Q1', exam: 'CS', year: 2009, qNo: 1, subject: 'Discrete Mathematics', topic: 'Group Theory',
    type: 'MCQ', marks: 1,
    text: 'Which one of the following is NOT necessarily a property of a Group?',
    options: { A: 'Commutativity', B: 'Associativity', C: 'Existence of inverse for every element', D: 'Existence of identity' },
    answer: ['A'], source: '2009_CS.pdf (Page 2)',
    solution: 'Commutativity is only required for an Abelian group, not a general group.'
  },
  {
    id: 'CS_2009_Q9', exam: 'CS', year: 2009, qNo: 9, subject: 'Operating Systems', topic: 'Virtual Memory',
    type: 'MCQ', marks: 1,
    text: 'In which one of the following page replacement policies, Belady’s anomaly may occur?',
    options: { A: 'FIFO', B: 'Optimal', C: 'LRU', D: 'MRU' },
    answer: ['A'], source: '2009_CS.pdf (Page 2)',
    solution: 'FIFO is not a stack algorithm and can suffer increased page faults when allocated more frames.'
  },

  // --- GATE 2010 CS (Authentic from 2010_CS.pdf) ---
  {
    id: 'CS_2010_Q13', exam: 'CS', year: 2010, qNo: 13, subject: 'Compiler Design', topic: 'Symbol Table',
    type: 'MCQ', marks: 1,
    text: 'Which data structure in a compiler is used for managing information about variables and their attributes?',
    options: { A: 'Abstract syntax tree', B: 'Symbol table', C: 'Semantic stack', D: 'Parse table' },
    answer: ['B'], source: '2010_CS.pdf (Page 3)',
    solution: 'The Symbol Table stores identifiers along with their type, scope, and memory offset attributes.'
  },
  {
    id: 'CS_2010_Q15', exam: 'CS', year: 2010, qNo: 15, subject: 'Computer Networks', topic: 'IPv4 Header',
    type: 'MCQ', marks: 1,
    text: 'One of the header fields in an IP datagram is the Time-to-Live (TTL) field. Which of the following statements best explains the need for this field?',
    options: { A: 'It can be used to prioritize packets.', B: 'It can be used to reduce delays.', C: 'It can be used to optimize throughput.', D: 'It can be used to prevent packet looping.' },
    answer: ['D'], source: '2010_CS.pdf (Page 4)',
    solution: 'Routers decrement TTL at every hop and discard the packet when TTL reaches 0, preventing infinite routing loops.'
  },

  // --- GATE 2011 CS (Authentic from 2011_CS.pdf) ---
  {
    id: 'CS_2011_Q1', exam: 'CS', year: 2011, qNo: 1, subject: 'Compiler Design', topic: 'Lexical Analysis',
    type: 'MCQ', marks: 1,
    text: 'In a compiler, keywords of a language are recognized during:',
    options: { A: 'parsing of the program', B: 'the code generation', C: 'the lexical analysis of the program', D: 'dataflow analysis' },
    answer: ['C'], source: '2011_CS.pdf (Page 2)',
    solution: 'The lexical analyzer (scanner) matches character streams against regular expressions to tokenize keywords and identifiers.'
  },
  {
    id: 'CS_2011_Q3', exam: 'CS', year: 2011, qNo: 3, subject: 'Engineering Mathematics', topic: 'Probability',
    type: 'MCQ', marks: 1,
    text: 'If two fair coins are flipped and at least one of the outcomes is known to be a head, what is the probability that both outcomes are heads?',
    options: { A: '1/3', B: '1/4', C: '1/2', D: '2/3' },
    answer: ['A'], source: '2011_CS.pdf (Page 2)',
    solution: 'Sample space given at least one head is {HH, HT, TH} (3 equally likely outcomes). Only {HH} has both heads → 1/3.'
  },

  // --- GATE 2012 CS (Authentic from 2012_CS.pdf + Official Key) ---
  {
    id: 'CS_2012_Q1', exam: 'CS', year: 2012, qNo: 1, subject: 'Discrete Mathematics', topic: 'Propositional Logic',
    type: 'MCQ', marks: 1,
    text: 'Consider the following logical inferences.\nI1: If it rains then the cricket match will not be played. The cricket match was played. Inference: There was no rain.\nI2: If it rains then the cricket match will not be played. It did not rain. Inference: The cricket match was played.\nWhich of the following is TRUE?',
    options: { A: 'Both I1 and I2 are correct inferences', B: 'I1 is correct but I2 is not a correct inference', C: 'I1 is not correct but I2 is a correct inference', D: 'Both I1 and I2 are not correct inferences' },
    answer: ['B'], source: '2012_CS.pdf (Page 2, Official Key: B)',
    solution: 'P → ¬Q and Q implies ¬P (Modus Tollens, valid). ¬P does not imply Q (fallacy of denying the antecedent).'
  },
  {
    id: 'CS_2012_Q2', exam: 'CS', year: 2012, qNo: 2, subject: 'DBMS', topic: 'Normalization',
    type: 'MCQ', marks: 1,
    text: 'Which of the following is TRUE?',
    options: { A: 'Every relation in 3NF is also in BCNF', B: 'A relation R is in 3NF if every non-prime attribute of R is fully functionally dependent on every key of R', C: 'Every relation in BCNF is also in 3NF', D: 'No relation can be in both BCNF and 3NF' },
    answer: ['C'], source: '2012_CS.pdf (Page 2, Official Key: C)',
    solution: 'BCNF is strictly stronger than 3NF, so every BCNF relation satisfies 3NF.'
  },
  {
    id: 'CS_2012_Q3', exam: 'CS', year: 2012, qNo: 3, subject: 'Programming & DS', topic: 'C Switch Fallthrough',
    type: 'MCQ', marks: 1, isMTA: true,
    text: 'What will be the output of the following C program segment?\nchar inChar = \'A\';\nswitch (inChar) {\n  case \'A\': printf("Choice A\\n");\n  case \'B\':\n  case \'C\': printf("Choice B");\n  case \'D\':\n  case \'E\':\n  default: printf("No Choice");\n}',
    options: { A: 'No Choice', B: 'Choice A', C: 'Choice A\nChoice B No Choice', D: 'Program gives no output as it is erroneous' },
    answer: ['MTA'], source: '2012_CS.pdf (Page 2, Official Key: Marks to All)',
    solution: 'Due to missing break statements, output is "Choice A\\nChoice BNo Choice" without space. IIT awarded Marks to All (MTA).'
  },
  {
    id: 'CS_2012_Q4', exam: 'CS', year: 2012, qNo: 4, subject: 'Algorithms', topic: 'Complexity Classes',
    type: 'MCQ', marks: 1,
    text: 'Assuming P ≠ NP, which of the following is TRUE?',
    options: { A: 'NP-complete = NP', B: 'NP-complete ∩ P = ∅', C: 'NP-hard = NP', D: 'P = NP-complete' },
    answer: ['B'], source: '2012_CS.pdf (Page 2, Official Key: B)',
    solution: 'If any NP-complete problem were in P, then P = NP. Since P ≠ NP,
