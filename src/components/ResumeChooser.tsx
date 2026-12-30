import { Download } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";

const resumes = [
  ["Data, Analytics and AI", "resume", "General"],
  ["Data and Business Analysis", "resume-analyst", "Analyst"],
  ["AI / ML Engineering and Data Science", "resume-aiml", "AI-ML"],
];

export function ResumeChooser() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="btn resume" aria-label="Choose a resume">
          Resume <Download />
        </button>
      </DialogTrigger>
      <DialogContent className="viewer resume-chooser">
        <DialogTitle>Choose a resume</DialogTitle>
        <DialogDescription>Download the PDF for your role.</DialogDescription>
        {resumes.map(([label, path, role]) => (
          <a
            className="btn"
            href={"/" + path + ".pdf"}
            download={"Viraj-Barapatre-" + role + "-Resume.pdf"}
            key={path}
          >
            {label}
            <Download aria-hidden="true" />
          </a>
        ))}
      </DialogContent>
    </Dialog>
  );
}
