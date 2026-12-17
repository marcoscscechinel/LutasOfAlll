import { updateNews } from "./scripts/update-news.mjs";

const outputPath = "C:/Users/helen/AppData/Local/Temp/opencode/news-e2e-test.json";
await updateNews({ outputPath });
console.log("updateNews concluído");
