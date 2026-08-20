import students from "../data.js";

function getFinalStatus(marks, attendance) {
  if (marks > 50 && attendance > 60) {
    return "Pass";
  }

  if (marks > 50 && attendance <= 60) {
    return "Attendance Shortage";
  }

  return "Fail";
}

function Table() {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Marks</th>
            <th>Attendance</th>
            <th>Final Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.marks}</td>
              <td>{student.attendance}%</td>
              <td className={`status ${getFinalStatus(student.marks, student.attendance)
                .toLowerCase()
                .replace(" ", "-")}`}>
                {getFinalStatus(student.marks, student.attendance)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
