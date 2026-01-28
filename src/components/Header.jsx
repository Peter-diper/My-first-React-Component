const courseStatus = ["All", "Active", "Completed", "Upcoming"];

export default function Header() {
  return (
    <div>
      <h1 className="title">My Course (3)</h1>
      <div className="course-status">
        {courseStatus.map((s) => (
          <div key={s} className="">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
