function CourseItem({ course }) {
  return (
    <div className="course--item">
      <div className="course--img">
        <img src="" alt="" />
      </div>
      <div className="course--content">
        {/* content header */}
        {<CourseItemHeader course={course} />}
        {/* content footer */}
        {<CourseItemFooter course={course} />}
      </div>
    </div>
  );
}

export default CourseItem;

function CourseItemHeader({ course }) {
  return (
    <div className="content--header">
      <div className="content--header__wrapper">
        <h3 className="course--title">{course.title}</h3>
        <p className="course--desc">{course.decription}</p>
      </div>
      <span className="rate">⭐ {course.rate}</span>
    </div>
  );
}

function CourseItemFooter({ course }) {
  return (
    <div className="content--footer">
      <div className="course--tags">
        {course.tags.map((tag) => (
          <div key={tag} className="course--tag">
            {tag}
          </div>
        ))}
      </div>

      <div className="course--status">
        <p className="course--date">
          {new Date(course.start).toLocaleDateString("en", {
            month: "short",
            year: "numeric",
            day: "numeric",
          })}
        </p>
        <div
          className={`badge ${
            course.status === "Active"
              ? "badge--primery"
              : course.status === "Upcoming"
              ? "badge--secondry"
              : ""
          }
          }`}
        >
          {course.status}
        </div>
      </div>
    </div>
  );
}
