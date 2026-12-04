export const SKILL_CATEGORIES = [
  { key: 'All', label: 'All Technologies' },
  { key: 'Frontend', label: 'Frontend' },
  { key: 'Backend', label: 'Backend' },
  { key: 'Databases', label: 'Databases' },
  { key: 'UI/UX', label: 'UI/UX Design' },
  { key: 'Tools', label: 'Tools' },
];

export const SKILL_ITEMS = [
  { name: 'React.js', category: 'Frontend', tag: 'UI Library', icon: 'react' },
  { name: 'Next.js', category: 'Frontend', tag: 'UI Library', icon: 'react' },
  { name: 'JavaScript', category: 'Frontend', tag: 'ES6+ / DOM', icon: 'code' },
  { name: 'Typecript', category: 'Frontend', tag: 'ES6+ / DOM', icon: 'code' },
  { name: 'Tailwind CSS', category: 'Frontend', tag: 'Utility CSS', icon: 'layers' },
  { name: 'HTML5', category: 'Frontend', tag: 'Semantic Markup', icon: 'layout' },
  { name: 'CSS3', category: 'Frontend', tag: 'Grid & Flexbox', icon: 'palette' },
  { name: 'Node.js', category: 'Backend', tag: 'Runtime & Express', icon: 'server' },
  { name: 'PHP', category: 'Backend', tag: 'Server Scripting', icon: 'terminal' },
  { name: 'REST APIs', category: 'Backend', tag: 'Architecture', icon: 'cpu' },
  { name: 'MySQL', category: 'Databases', tag: 'Relational SQL', icon: 'database' },
  { name: 'MongoDB', category: 'Databases', tag: 'NoSQL Document', icon: 'database' },
  { name: 'Figma', category: 'UI/UX', tag: 'Interface Design', icon: 'pentool' },
  { name: 'Design Systems', category: 'UI/UX', tag: 'Components & Tokens', icon: 'layers' },
  { name: 'Prototyping', category: 'UI/UX', tag: 'Interactive Flows', icon: 'spark' },
  { name: 'Git & GitHub', category: 'Tools', tag: 'Version Control', icon: 'git' },
  { name: 'VS Code', category: 'Tools', tag: 'Code Editor', icon: 'code' },
  { name: 'Postman', category: 'Tools', tag: 'API Testing', icon: 'terminal' },
];

export function getSkillsByCategory(category) {
  if (category === 'All') return SKILL_ITEMS;
  return SKILL_ITEMS.filter((item) => item.category === category);
}
