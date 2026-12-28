import a1 from "../content/articles/build-a-study-timetable-that-works.json";
import a2 from "../content/articles/active-recall-study-method.json";
import a3 from "../content/articles/research-school-assignment-reliable-sources.json";
import a4 from "../content/articles/scholarship-application-preparation-checklist.json";
import a5 from "../content/articles/digital-literacy-essential-skills-for-students.json";

export const articles = [a5, a4, a3, a2, a1].sort((a,b) => new Date(b.publishedAt)-new Date(a.publishedAt));
export const categories = [...new Set(articles.map(a => a.category))].sort();
export function articleUrl(slug) { return `/articles/${slug}`; }
export function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-NG", { year:"numeric", month:"long", day:"numeric" });
}