import React, { useState } from "react";
import toast from "react-hot-toast";
import { generateResume } from "../api/ResumeService";
import { useForm, useFieldArray } from "react-hook-form";
import Resume from "../components/Resume";
import {
  Brain,
  Trash2,
  Send,
  BookOpen,
  Plus,
  RotateCcw,
  Pencil
} from "lucide-react";

const GenerateResume = () => {
  const [data, setData] = useState({
    personalInformation: {
      fullName: "Birat Dey"
    },
    summary: "",
    skills: [],
    experience: [],
    education: [],
    certifications: [],
    projects: [],
    languages: [],
    interests: []
  });

  const { register, handleSubmit, control, reset } = useForm({
    defaultValues: data
  });

  const [showFormUI, setShowFormUI] = useState(false);
  const [showResumeUI, setShowResumeUI] = useState(false);
  const [showPromptInput, setShowPromptInput] = useState(true);

  const experienceFields = useFieldArray({ control, name: "experience" });
  const educationFields = useFieldArray({ control, name: "education" });
  const certificationsFields = useFieldArray({
    control,
    name: "certifications"
  });
  const projectsFields = useFieldArray({ control, name: "projects" });
  const languagesFields = useFieldArray({ control, name: "languages" });
  const interestsFields = useFieldArray({ control, name: "interests" });
  const skillsFields = useFieldArray({ control, name: "skills" });

  const onSubmit = (formData) => {
    setData({ ...formData });
    setShowFormUI(false);
    setShowPromptInput(false);
    setShowResumeUI(true);
  };

  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const responseData = await generateResume(description);
      reset(responseData.data);

      toast.success("Resume Generated Successfully!", {
        duration: 3000,
        position: "top-center"
      });
      setShowFormUI(true);
      setShowPromptInput(false);
      setShowResumeUI(false);
    } catch (error) {
      console.log(error);
      toast.error("Error Generating Resume!");
    } finally {
      setLoading(false);
      setDescription("");
    }
  };

  const handleClear = () => {
    setDescription("");
  };

  const formatLabel = (key) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());

  const renderInput = (name, label, type = "text") => (
    <div className="w-full mb-3">
      <label className="block text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em] mb-1.5">
        {label}
      </label>
      <input
        type={type}
        {...register(name)}
        className="w-full bg-[#17171c] border border-[#8b8e9c]/60 focus:border-[#ab8ff1] focus:outline-none rounded-[3px] px-3.5 py-2.5 text-[14px] text-[#dad7de] placeholder-[#62626f] transition-colors"
      />
    </div>
  );

  const renderFieldArray = (fields, label, name, keys) => (
    <div className="w-full pt-4 border-t border-[#aeaac0]/15">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display-grotesk font-medium text-[24px] leading-[1] tracking-[-0.03em] text-[#dad7de]">
          {label}
        </h3>
        <button
          type="button"
          onClick={() =>
            fields.append(
              keys.reduce((acc, key) => ({ ...acc, [key]: "" }), {})
            )
          }
          className="inline-flex items-center gap-1.5 bg-transparent border border-[#8b8e9c] hover:border-[#ab8ff1] text-[#aeaac0] hover:text-[#dad7de] rounded-[3px] px-3 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Add {label}</span>
        </button>
      </div>

      <div className="space-y-4">
        {fields.fields.map((field, index) => (
          <div
            key={field.id}
            className="p-5 rounded-[10px] bg-[#17171c] border border-[#aeaac0]/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              {keys.map((key) => (
                <div key={key}>
                  {renderInput(`${name}.${index}.${key}`, formatLabel(key))}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => fields.remove(index)}
              className="inline-flex items-center gap-1.5 bg-[#08080a] border border-[#aeaac0]/25 hover:border-[#ab8ff1]/60 text-[#8b8e9c] hover:text-[#dad7de] rounded-[3px] px-3 py-1.5 text-[12px] font-medium mt-2 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Remove {label}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  function showFormFunction() {
    return (
      <div className="w-full max-w-[1000px] mx-auto">
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#08080a] border border-[#aeaac0]/40 rounded-[3px] px-[10px] py-[5px] text-[13px] font-medium text-[#aeaac0]">
            <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
            <span>Step 2 • Review &amp; Refine</span>
          </div>
          <h1 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de] flex items-center justify-center gap-3">
            <BookOpen className="w-7 h-7 text-[#8b8e9c]" strokeWidth={1.5} />
            <span>Resume Form</span>
          </h1>
          <p className="text-[16px] text-[#8b8e9c] tracking-[-0.01em]">
            Review the AI-extracted fields below and customize any section before exporting.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 sm:p-[30px] space-y-6 bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px]"
        >
          <div>
            <h3 className="font-display-grotesk font-medium text-[24px] leading-[1] tracking-[-0.03em] text-[#dad7de] mb-4">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              {renderInput("personalInformation.fullName", "Full Name")}
              {renderInput("personalInformation.email", "Email", "email")}
              {renderInput("personalInformation.phoneNumber", "Phone Number", "tel")}
              {renderInput("personalInformation.location", "Location")}
              {renderInput("personalInformation.linkedin", "LinkedIn", "url")}
              {renderInput("personalInformation.gitHub", "GitHub", "url")}
              {renderInput("personalInformation.portfolio", "Portfolio", "url")}
            </div>
          </div>

          <div className="pt-4 border-t border-[#aeaac0]/15">
            <h3 className="font-display-grotesk font-medium text-[24px] leading-[1] tracking-[-0.03em] text-[#dad7de] mb-3">
              Summary
            </h3>
            <textarea
              {...register("summary")}
              rows={4}
              className="w-full bg-[#17171c] border border-[#8b8e9c]/60 focus:border-[#ab8ff1] focus:outline-none rounded-[3px] px-3.5 py-2.5 text-[14px] leading-[1.4] text-[#dad7de] placeholder-[#62626f] transition-colors"
            />
          </div>

          {renderFieldArray(skillsFields, "Skills", "skills", ["title", "level"])}
          {renderFieldArray(experienceFields, "Experience", "experience", [
            "jobTitle",
            "company",
            "location",
            "duration",
            "responsibility"
          ])}
          {renderFieldArray(educationFields, "Education", "education", [
            "degree",
            "university",
            "location",
            "graduationYear"
          ])}
          {renderFieldArray(certificationsFields, "Certifications", "certifications", [
            "title",
            "issuingOrganization",
            "year"
          ])}
          {renderFieldArray(projectsFields, "Projects", "projects", [
            "title",
            "description",
            "technologiesUsed",
            "githubLink"
          ])}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>{renderFieldArray(languagesFields, "Languages", "languages", ["name"])}</div>
            <div>{renderFieldArray(interestsFields, "Interests", "interests", ["name"])}</div>
          </div>

          <div className="pt-4 border-t border-[#aeaac0]/15">
            <button
              type="submit"
              className="w-full bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] py-3 text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
            >
              Generate Resume Preview
            </button>
          </div>
        </form>
      </div>
    );
  }

  function ShowInputField() {
    return (
      <div className="w-full max-w-[740px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#08080a] border border-[#aeaac0]/40 rounded-[3px] px-[10px] py-[5px] text-[13px] font-medium text-[#aeaac0] mb-6">
          <span className="w-1 h-1 rounded-full bg-[#ab8ff1]" />
          <span>Quantum Catalyst • AI Resume Generator</span>
        </div>

        <h1 className="font-display-grotesk font-medium text-[36px] sm:text-[48px] leading-[1] tracking-[-0.04em] text-[#dad7de] flex items-center justify-center gap-3">
          <Brain className="w-8 h-8 text-[#ab8ff1]" strokeWidth={1.5} />
          <span>AI Resume Description Input</span>
        </h1>

        <p className="mt-4 mb-8 text-[16px] sm:text-[18px] leading-[1.4] tracking-[-0.01em] text-[#8b8e9c] max-w-xl mx-auto">
          Enter a detailed description about your skills, experience, education, and projects to generate a structured resume.
        </p>

        <div className="bg-[#0d0d12] border border-[#aeaac0]/20 rounded-[10px] p-6 sm:p-[30px] text-left">
          <label className="block text-[13px] font-medium text-[#aeaac0] tracking-[-0.01em] mb-2">
            Your background &amp; experience
          </label>
          <textarea
            disabled={loading}
            className="w-full h-52 bg-[#17171c] border border-[#8b8e9c]/70 focus:border-[#ab8ff1] focus:outline-none rounded-[3px] p-4 text-[14px] leading-[1.4] tracking-[-0.01em] text-[#dad7de] placeholder-[#62626f] resize-none transition-colors mb-6"
            placeholder="e.g., I am a Java Developer with 2 years of experience building scalable Spring Boot microservices, MySQL/MongoDB APIs, and AWS Docker deployments..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={handleClear}
              disabled={loading}
              className="inline-flex items-center gap-2 bg-transparent border border-[#8b8e9c] hover:border-[#aeaac0] text-[#aeaac0] hover:text-[#dad7de] rounded-[3px] px-[14px] py-[8px] text-[14px] font-medium tracking-[-0.01em] transition-colors"
            >
              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
              <span>Clear</span>
            </button>

            <button
              type="button"
              disabled={loading || !description.trim()}
              onClick={handleGenerate}
              className="inline-flex items-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 disabled:opacity-50 text-[#08080a] rounded-[3px] px-[16px] py-[8px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
            >
              {loading ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                <Send className="w-4 h-4" strokeWidth={1.5} />
              )}
              <span>{loading ? "Generating..." : "Generate Resume"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  function showResume() {
    return (
      <div className="w-full max-w-[1000px] mx-auto">
        <Resume data={data} />

        <div className="flex flex-wrap mt-8 justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setShowPromptInput(true);
              setShowFormUI(false);
              setShowResumeUI(false);
            }}
            className="inline-flex items-center gap-2 bg-[#dad7de] hover:bg-[#dad7de]/90 text-[#08080a] rounded-[3px] px-[16px] py-[9px] text-[14px] font-medium tracking-[-0.01em] shadow-[0_-1px_0_0_#31313a] transition-opacity"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
            <span>Generate Another</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowPromptInput(false);
              setShowFormUI(true);
              setShowResumeUI(false);
            }}
            className="inline-flex items-center gap-2 bg-transparent border border-[#8b8e9c] hover:border-[#aeaac0] text-[#aeaac0] hover:text-[#dad7de] rounded-[3px] px-[14px] py-[9px] text-[14px] font-medium tracking-[-0.01em] transition-colors"
          >
            <Pencil className="w-4 h-4" strokeWidth={1.5} />
            <span>Edit Resume</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#08080a] text-[#aeaac0] font-body-system py-20 px-4 sm:px-6 overflow-hidden selection:bg-[#ab8ff1] selection:text-[#08080a]">
      {/* Subtle Unicorn Studio Aurora Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-[130px] opacity-25"
        style={{
          background: "radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201) 55%, transparent 80%)"
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col items-center justify-center">
        {showFormUI && showFormFunction()}
        {showPromptInput && ShowInputField()}
        {showResumeUI && showResume()}
      </div>
    </div>
  );
};

export default GenerateResume;
