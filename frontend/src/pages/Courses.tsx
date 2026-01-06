import { useEffect, useState } from "react";
import { getCourses, createCourse } from "../api";

export default function Courses() {
  const [courses, setCourses] = useState<[]>([]);
  const [title, setTitle] = useState("");

  const loadCourses = async () => {
    const courses:any = await getCourses();
    setCourses(courses.data);
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const addCourse = async () => {
    if (!title) return;
    await createCourse(title);
    setTitle("");
    loadCourses();
  };
console.log(courses,"----------cousres")
  return (
    <>
      <input placeholder="Course title" value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={addCourse}>Add</button>

      <ul>
        {courses.length >0 && courses?.map((c:any) => (
          <li key={c.id}>{c.title}</li>
        ))}
      </ul>
    </>
  );
}
