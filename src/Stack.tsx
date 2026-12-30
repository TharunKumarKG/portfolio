const I = "https://img.icons8.com";

const GROUPS: Record<string, [string, string][]> = {
  "Languages I know": [
    ["Python", "color/48/000000/python.png"],
    ["C", "fluency/48/c-programming.png"],
    ["Java", "color/48/000000/java-coffee-cup-logo.png"],
    ["C++", "color/48/c-plus-plus-logo.png"],
    ["JavaScript", "color/48/000000/javascript.png"],
    ["SQL", "3d-fluency/94/database.png"],
  ],
  
  "Web Technology":[
    ["HTML", "color/48/000000/html-5.png"],
    ["CSS", "color/48/000000/css3.png"],
    ["React", "color/48/000000/react-native.png"],
    ["Tailwind CSS", "fluency/48/tailwind_css.png"],
    ["Bootstrap","color-glass/48/bootstrap.png"],
    ["Vite", "fluency/48/vite.png"],
    ["Node.js", "color/48/nodejs.png"],
    ["PostgreSQL", "external-tal-revivo-shadow-tal-revivo/48/external-postgre-sql-a-free-and-open-source-relational-database-management-system-logo-shadow-tal-revivo.png"],
    ["MySQL", "color/48/000000/mysql-logo.png"],
    ["MongoDB", "color/48/000000/mongo-db.png"],
  ],
  "IDE I use": [
    ["Visual Studio", "color/48/visual-studio--v2.png"],
    ["VS Code", "color/48/000000/visual-studio-code-2019.png"],
    ["Notepad++","color/48/notepad-plus-plus.png"],
    ["Arduino", "fluent/48/000000/arduino.png"],
  ],
  "Tools I use":[
    ["Git", "color/50/000000/git.png"],
    ["GitHub", "fluency/48/github.png"],
    ["Linux", "external-tal-revivo-color-tal-revivo/48/external-linux-a-family-of-open-source-unix-like-operating-systems-based-on-the-linux-kernel-logo-color-tal-revivo.png"],
    ["Microsoft", "color/48/microsoft.png"],
    ["Microsoft Office", "fluency/50/microsoft-office-2019.png"],
    ["Claude", "fluency/48/claude-ai.png"],
    ["ChatGPT", "fluency/48/chatgpt--v1.png"],
    ["Canva", "fluency/48/canva.png"],
    ["Blender","fluency/48/blender-3d.png"],
  ],
};

export default function Stack() {
  return (
    <div className="space-y-8">
      {Object.entries(GROUPS).map(([title, items]) => (
        <div key={title} className="card">
          <h3 className="mb-4 text-center font-bold text-hi">{title}</h3>
          <ul className="flex flex-wrap justify-center gap-4">
            {items.map(([name, path]) => (
              <li key={name} title={name} className="rounded-xl bg-white p-2 transition hover:-translate-y-1">
                <img src={`${I}/${path}`} alt={name} width={40} height={40} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      ))}

    </div>
  );
}
