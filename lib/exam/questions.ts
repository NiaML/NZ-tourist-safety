import type { Question } from "@/types/exam";

/**
 * Sample NZ defensive driving question bank.
 * Replace with DB-backed questions when ready.
 */
export const QUESTION_BANK: Question[] = [
  {
    id: "q1",
    category: "speed-limit",
    question: "What is the default open road speed limit for cars in New Zealand?",
    options: ["80 km/h", "100 km/h", "110 km/h", "90 km/h"],
    correctIndex: 1,
    hint: "It's the most common open-road limit.",
    explanation: "The default open road speed limit is 100 km/h unless signs indicate otherwise.",
  },
  {
    id: "q2",
    category: "speed-limit",
    question: "What is the speed limit in a built-up area unless signs show otherwise?",
    options: ["50 km/h", "60 km/h", "70 km/h", "40 km/h"],
    correctIndex: 0,
    hint: "Think residential streets and towns.",
    explanation: "Built-up area speed limit is 50 km/h by default.",
  },
  {
    id: "q3",
    category: "give-way",
    question: "At an uncontrolled intersection, who has right of way?",
    options: [
      "The car on the right",
      "The car going faster",
      "The bigger car",
      "The first car to arrive",
    ],
    correctIndex: 0,
    hint: "New Zealand uses the give-way-to-the-right rule.",
    explanation: "At uncontrolled intersections, you must give way to vehicles approaching from your right.",
  },
  {
    id: "q4",
    category: "give-way",
    question: "You are turning left at an intersection. Who must you give way to?",
    options: [
      "Oncoming vehicles turning right",
      "Vehicles behind you",
      "Vehicles on the roundabout",
      "Pedestrians crossing the road you are entering",
    ],
    correctIndex: 3,
    hint: "Think about vulnerable road users.",
    explanation: "When turning left, you must give way to pedestrians crossing the road you are entering.",
  },
  {
    id: "q5",
    category: "road-sign",
    question: "What does a blue circular sign with a white arrow mean?",
    options: [
      "Mandatory direction",
      "Warning",
      "Speed limit",
      "No entry",
    ],
    correctIndex: 0,
    hint: "Blue signs in NZ are informative or mandatory.",
    explanation: "Blue circular signs indicate mandatory instructions, like 'keep left' or 'turn left'.",
  },
  {
    id: "q6",
    category: "hazard",
    question: "What should you do when driving in wet weather?",
    options: [
      "Drive faster to get through it quickly",
      "Increase following distance to 4 seconds",
      "Turn on high beam",
      "Brake hard to test grip",
    ],
    correctIndex: 1,
    hint: "Stopping distance doubles in wet conditions.",
    explanation: "In wet weather, increase your following distance to at least 4 seconds to allow longer stopping time.",
  },
  {
    id: "q7",
    category: "road-sign",
    question: "A red octagonal sign means:",
    options: ["Stop", "Yield", "Speed limit", "No parking"],
    correctIndex: 0,
    hint: "It's the most recognizable sign shape.",
    explanation: "A red octagon is the STOP sign — you must come to a complete halt.",
  },
  {
    id: "q8",
    category: "hazard",
    question: "What does '10X' on a road sign near a railway crossing indicate?",
    options: [
      "10 km/h speed limit",
      "Approximately 10 trains per day",
      "10 second delay expected",
      "10% gradient",
    ],
    correctIndex: 0,
    hint: "It's about how fast you should go.",
    explanation: "It's a 10 km/h advisory speed for the railway crossing approach.",
  },
];
