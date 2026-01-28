const courses = [
  {
    id: 1,
    title: "English Lecture",
    decription: "language lesson with the most popular teachers",
    imgUrl: "",
    rate: "4.5",
    tags: ["langauges"],
    start: "2023-07-01t20:46:30.615Z",
    status: "Active",
  },
  {
    id: 2,
    title: "Desgin Srategy",
    decription: "Desgin Srategy lesson with the most popular teachers",
    imgUrl: "",
    rate: "4",
    tags: ["ui-ux", "web design"],
    start: "2024-07-01t20:46:30.615Z",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "React.js Course",
    decription: "React.js Course lesson with the most popular teachers",
    imgUrl: "",
    rate: "5",
    tags: ["Front-end", "Frontnd"],
    start: "2026-07-01t20:46:30.615Z",
    status: "Completed",
  },
];
import CourseItem from "./CourseItem";

function CourseList() {
  return (
    <div className="course--list">
      {courses.map((course) => (
        <CourseItem key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseList;
