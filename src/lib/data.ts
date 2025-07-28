export interface App {
  id: string;
  name: string;
  package_id: string;
  description: string;
  version: string;
  size: string;
  apk_url: string;
  icon_url: string;
  category: string;
  data_ai_hint: string;
}

export const availableApps: App[] = [
  {
    id: "1",
    name: "String Detective",
    package_id: "string.detective",
    description:
      "A powerful tool for developers to find, analyze, and manipulate strings within your projects. Supports regex and advanced search filters.",
    version: "1.0.0",
    size: "12 MB",
    apk_url: "#",
    icon_url: "https://placehold.co/128x128.png",
    category: "Developer Tools",
    data_ai_hint: "code search",
  },
  {
    id: "2",
    name: "Pixel Perfect",
    package_id: "pixel.perfect.pro",
    description:
      "Design and measure with precision. An on-screen ruler and protractor for designers and engineers. Ensure your layouts are pixel perfect.",
    version: "2.1.3",
    size: "25 MB",
    apk_url: "#",
    icon_url: "https://placehold.co/128x128.png",
    category: "Design",
    data_ai_hint: "ruler measure",
  },
  {
    id: "3",
    name: "Code Cleaner",
    package_id: "code.cleaner.dev",
    description:
      "Automatically format and lint your code on the fly. Supports over 20 programming languages. Keep your codebase clean and consistent.",
    version: "1.5.0",
    size: "18 MB",
    apk_url: "#",
    icon_url: "https://placehold.co/128x128.png",
    category: "Developer Tools",
    data_ai_hint: "code format",
  },
  {
    id: "4",
    name: "Photo Master",
    package_id: "photo.master.edit",
    description:
      "A full-featured photo editor with filters, effects, and advanced editing tools. Turn your photos into masterpieces.",
    version: "4.0.1",
    size: "88 MB",
    apk_url: "#",
    icon_url: "https://placehold.co/128x128.png",
    category: "Photography",
    data_ai_hint: "photo editor",
  },
  {
    id: "5",
    name: "Task Flow",
    package_id: "task.flow.organizer",
    description:
      "A minimalist to-do list and task manager to help you stay organized and productive. Syncs across all your devices.",
    version: "3.2.0",
    size: "30 MB",
    apk_url: "#",
    icon_url: "https://placehold.co/128x128.png",
    category: "Productivity",
    data_ai_hint: "checklist tasks",
  },
  {
    id: "6",
    name: "Synth Wave",
    package_id: "synth.wave.music",
    description:
      "Create and mix your own electronic music with a powerful and intuitive synthesizer. Includes a variety of presets and effects.",
    version: "1.8.2",
    size: "65 MB",
    apk_url: "#",
    icon_url: "https://placehold.co/128x128.png",
    category: "Music & Audio",
    data_ai_hint: "music synthesizer",
  },
];

export const userHistory: string[] = ["code.cleaner.dev"];
export const categoryPreferences: string[] = ["Developer Tools", "Productivity"];
