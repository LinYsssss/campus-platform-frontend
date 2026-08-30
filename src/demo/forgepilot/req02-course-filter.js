// Demo fixture: filtering is explicit and keeps an empty state deterministic.
export function filterCourses(courses, keyword = "", status = "") {
  const query = keyword.trim().toLowerCase();
  return courses.filter((course) =>
    (!query || course.name.toLowerCase().includes(query)) &&
    (!status || course.status === status),
  );
}
