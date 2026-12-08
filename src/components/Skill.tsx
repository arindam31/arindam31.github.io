
export default function Skill({title}: { title: string }) {
    return (
    <li
        className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-medium"
      >
        {title}
      </li>

    )
}