import { useState } from 'react'
import Task1 from './components/Task1'
import Task2 from './components/Task2'
import Task3 from './components/Task3'
import Task4 from './components/Task4'
import Task5 from './components/Task5'
import Task6 from './components/Task6'
import Task7 from './components/Task7'
import Task8 from './components/Task8'
import Task9 from './components/Task9'
import Task10 from './components/Task10'
import Task11 from './components/Task11'
import Task12 from './components/Task12'
import Task13 from './components/Task13'
import Task14 from './components/Task14'
import Task15 from './components/Task15'
import Task16 from './components/Task16'
import Task17 from './components/Task17'
import Task18 from './components/Task18'
import Task19 from './components/Task19'
import Task20 from './components/Task20'
import Task21 from './components/Task21'
import Task22 from './components/Task22'
import Task23 from './components/Task23'
import Task24 from './components/Task24'
import Task25 from './components/Task25'
import Task26 from './components/Task26'
import Task27 from './components/Task27'
import Task28 from './components/Task28'
import Task29 from './components/Task29'
import Task30 from './components/Task30'
import Task31 from './components/Task31'
import Task32 from './components/Task32'
import Task33 from './components/Task33'
import Task34 from './components/Task34'
import Task35 from './components/Task35'
import Task36 from './components/Task36'
import Task37 from './components/Task37'
import Task38 from './components/Task38'
import Task39 from './components/Task39'
import Task40 from './components/Task40'
import Task41 from './components/Task41'
import Task42 from './components/Task42'
import Task43 from './components/Task43'
import Task44 from './components/Task44'
import Task45 from './components/Task45'
import Task46 from './components/Task46'
import Task47 from './components/Task47'
import Task48 from './components/Task48'
import Task49 from './components/Task49'
import Task50 from './components/Task50'
import Task51 from './components/Task51'
import Task52 from './components/Task52'
import Task53 from './components/Task53'
import Task54 from './components/Task54'
import Task55 from './components/Task55'
import Task56 from './components/Task56'
import Task57 from './components/Task57'
import Task58 from './components/Task58'
import Task59 from './components/Task59'
import Task60 from './components/Task60'
import Task61 from './components/Task61'
import Task62 from './components/Task62'
import Task63 from './components/Task63'
import Task64 from './components/Task64'
import Task65 from './components/Task65'
import Task66 from './components/Task66'
import Task67 from './components/Task67'
import Task68 from './components/Task68'
import Task69 from './components/Task69'
import Task70 from './components/Task70'
import Task71 from './components/Task71'
import Task72 from './components/Task72'
import Task73 from './components/Task73'
import Task74 from './components/Task74'
import Task75 from './components/Task75'
import Task76 from './components/Task76'
import Task77 from './components/Task77'
import Task78 from './components/Task78'
import Task79 from './components/Task79'
import Task80 from './components/Task80'
import Task81 from './components/Task81'
import Task82 from './components/Task82'
import Task83 from './components/Task83'
import Task84 from './components/Task84'
import Task85 from './components/Task85'
import Task86 from './components/Task86'
import Task87 from './components/Task87'
import Task88 from './components/Task88'
import Task89 from './components/Task89'
import Task90 from './components/Task90'
import Task91 from './components/Task91'
import Task92 from './components/Task92'
import Task93 from './components/Task93'
import Task94 from './components/Task94'
import Task95 from './components/Task95'
import Task96 from './components/Task96'
import Task97 from './components/Task97'
import Task98 from './components/Task98'
import Task99 from './components/Task99'
import Task100 from './components/Task100'
import Task101 from './components/Task101'
import Task102 from './components/Task102'
import Task103 from './components/Task103'
import Task104 from './components/Task104'
import Task105 from './components/Task105'
import Task106 from './components/Task106'

function App() {
  const [currentTask, setCurrentTask] = useState(1)

  const components = {
    1: Task1, 2: Task2, 3: Task3, 4: Task4, 5: Task5,
    6: Task6, 7: Task7, 8: Task8, 9: Task9, 10: Task10,
    11: Task11, 12: Task12, 13: Task13, 14: Task14, 15: Task15,
    16: Task16, 17: Task17, 18: Task18, 19: Task19, 20: Task20,
    21: Task21, 22: Task22, 23: Task23, 24: Task24, 25: Task25,
    26: Task26, 27: Task27, 28: Task28, 29: Task29, 30: Task30,
    31: Task31, 32: Task32, 33: Task33, 34: Task34, 35: Task35,
    36: Task36, 37: Task37, 38: Task38, 39: Task39, 40: Task40,
    41: Task41, 42: Task42, 43: Task43, 44: Task44, 45: Task45,
    46: Task46, 47: Task47, 48: Task48, 49: Task49, 50: Task50,
    51: Task51, 52: Task52, 53: Task53, 54: Task54, 55: Task55,
    56: Task56, 57: Task57, 58: Task58, 59: Task59, 60: Task60,
    61: Task61, 62: Task62, 63: Task63, 64: Task64, 65: Task65,
    66: Task66, 67: Task67, 68: Task68, 69: Task69, 70: Task70,
    71: Task71, 72: Task72, 73: Task73, 74: Task74, 75: Task75,
    76: Task76, 77: Task77, 78: Task78, 79: Task79, 80: Task80,
    81: Task81, 82: Task82, 83: Task83, 84: Task84, 85: Task85,
    86: Task86, 87: Task87, 88: Task88, 89: Task89, 90: Task90,
    91: Task91, 92: Task92, 93: Task93, 94: Task94, 95: Task95,
    96: Task96, 97: Task97, 98: Task98, 99: Task99, 100: Task100,
    101: Task101, 102: Task102, 103: Task103, 104: Task104, 105: Task105, 106: Task106
  }

  const Component = components[currentTask]

  return (
    <div>
      <select value={currentTask} onChange={(e) => setCurrentTask(Number(e.target.value))}>
        {Object.keys(components).map(num => (
          <option key={num} value={num}>Задание {num}</option>
        ))}
      </select>
      <Component />
    </div>
  )
}

export default App