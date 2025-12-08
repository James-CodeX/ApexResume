'use client';

import { useState } from 'react';
import { ResumeData } from '@/types/resume';
import EditableField from './EditableField';
import { Pencil, Plus, X } from 'lucide-react';

interface ResumeCanvasProps {
  data: ResumeData;
  onUpdate: (data: ResumeData) => void;
}

export default function ResumeCanvas({ data, onUpdate }: ResumeCanvasProps) {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  const updateField = (path: string[], value: any) => {
    const newData = JSON.parse(JSON.stringify(data));
    let current: any = newData;

    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }

    current[path[path.length - 1]] = value;
    onUpdate(newData);
  };

  const addBullet = (experienceIndex: number) => {
    const newData = { ...data };
    newData.experience[experienceIndex].bullets.push('');
    onUpdate(newData);
  };

  const removeBullet = (experienceIndex: number, bulletIndex: number) => {
    const newData = { ...data };
    newData.experience[experienceIndex].bullets.splice(bulletIndex, 1);
    onUpdate(newData);
  };

  const updateBullet = (experienceIndex: number, bulletIndex: number, value: string) => {
    const newData = { ...data };
    newData.experience[experienceIndex].bullets[bulletIndex] = value;
    onUpdate(newData);
  };

  return (
    <div className="min-h-screen py-16 px-4 noise-texture relative">
      <div
        className="max-w-[800px] mx-auto bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] animate-in fade-in duration-500"
        style={{ aspectRatio: '1/1.414' }}
      >
        <div className="p-16">
          {/* Header Section */}
          <div
            className="relative mb-12 group"
            onMouseEnter={() => setHoveredSection('header')}
            onMouseLeave={() => setHoveredSection(null)}
          >
            {hoveredSection === 'header' && (
              <Pencil className="absolute -top-2 -right-2 w-4 h-4 text-[#2C5F4F] opacity-0 group-hover:opacity-100 transition-all duration-150 transform group-hover:-translate-y-0.5 print:hidden" />
            )}

            <EditableField
              value={data.header.name}
              onChange={(value) => updateField(['header', 'name'], value)}
              className="font-playfair text-5xl font-bold text-[#1A1A1A] mb-2"
            />

            <EditableField
              value={data.header.title}
              onChange={(value) => updateField(['header', 'title'], value)}
              className="font-inter text-xl text-[#6B6B6B] mb-6"
            />

            <div className="flex flex-wrap gap-4 text-sm text-[#6B6B6B] font-inter">
              <EditableField
                value={data.header.email}
                onChange={(value) => updateField(['header', 'email'], value)}
                className="hover:text-[#2C5F4F]"
              />
              <span>•</span>
              <EditableField
                value={data.header.phone}
                onChange={(value) => updateField(['header', 'phone'], value)}
                className="hover:text-[#2C5F4F]"
              />
              {data.header.links && data.header.links.map((link, i) => (
                <span key={i} className="flex gap-4">
                  <span>•</span>
                  <EditableField
                    value={link}
                    onChange={(value) => {
                      const newLinks = [...data.header.links];
                      newLinks[i] = value;
                      updateField(['header', 'links'], newLinks);
                    }}
                    className="hover:text-[#2C5F4F]"
                  />
                </span>
              ))}
            </div>
          </div>

          {/* Summary Section */}
          <div
            className="relative mb-12 group"
            onMouseEnter={() => setHoveredSection('summary')}
            onMouseLeave={() => setHoveredSection(null)}
          >
            {hoveredSection === 'summary' && (
              <Pencil className="absolute -top-2 -right-2 w-4 h-4 text-[#2C5F4F] opacity-0 group-hover:opacity-100 transition-all duration-150 transform group-hover:-translate-y-0.5 print:hidden" />
            )}

            <h2 className="font-playfair text-2xl font-semibold text-[#1A1A1A] mb-4">
              Professional Summary
            </h2>

            <EditableField
              value={data.summary}
              onChange={(value) => updateField(['summary'], value)}
              className="font-inter text-sm text-[#1A1A1A] leading-[1.7]"
              multiline
            />
          </div>

          {/* Experience Section */}
          <div className="mb-12">
            <h2 className="font-playfair text-2xl font-semibold text-[#1A1A1A] mb-6">
              Experience
            </h2>

            {data.experience.map((exp, index) => (
              <div
                key={index}
                className="relative mb-8 last:mb-0 group"
                onMouseEnter={() => setHoveredSection(`experience-${index}`)}
                onMouseLeave={() => setHoveredSection(null)}
              >
                {hoveredSection === `experience-${index}` && (
                  <Pencil className="absolute -top-2 -right-2 w-4 h-4 text-[#2C5F4F] opacity-0 group-hover:opacity-100 transition-all duration-150 transform group-hover:-translate-y-0.5 print:hidden" />
                )}

                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <EditableField
                      value={exp.role}
                      onChange={(value) => {
                        const newExp = [...data.experience];
                        newExp[index].role = value;
                        updateField(['experience'], newExp);
                      }}
                      className="font-inter text-base font-medium text-[#1A1A1A]"
                    />
                    <EditableField
                      value={exp.company}
                      onChange={(value) => {
                        const newExp = [...data.experience];
                        newExp[index].company = value;
                        updateField(['experience'], newExp);
                      }}
                      className="font-inter text-base font-medium text-[#1A1A1A]"
                    />
                  </div>

                  <div className="text-right">
                    <EditableField
                      value={exp.date}
                      onChange={(value) => {
                        const newExp = [...data.experience];
                        newExp[index].date = value;
                        updateField(['experience'], newExp);
                      }}
                      className="font-inter text-xs text-[#6B6B6B] uppercase tracking-wider"
                    />
                  </div>
                </div>

                <ul className="mt-3 space-y-2">
                  {exp.bullets.map((bullet, bulletIndex) => (
                    <li
                      key={bulletIndex}
                      className="flex items-start gap-3 group/bullet"
                    >
                      <span className="text-[#2C5F4F] mt-1.5 flex-shrink-0">•</span>
                      <div className="flex-1 flex items-start gap-2">
                        <EditableField
                          value={bullet}
                          onChange={(value) => updateBullet(index, bulletIndex, value)}
                          className="font-inter text-sm text-[#1A1A1A] leading-[1.7] flex-1"
                          multiline
                        />
                        <button
                          onClick={() => removeBullet(index, bulletIndex)}
                          className="opacity-0 group-hover/bullet:opacity-100 transition-opacity duration-150 p-1 hover:bg-red-50 rounded print:hidden"
                        >
                          <X className="w-3 h-3 text-red-500" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => addBullet(index)}
                  className="mt-3 flex items-center gap-2 text-sm text-[#2C5F4F] hover:text-[#1e4a3d] transition-colors duration-150 font-inter print:hidden"
                >
                  <Plus className="w-4 h-4" />
                  Add Bullet
                </button>
              </div>
            ))}
          </div>

          {/* Education Section */}
          <div className="mb-12">
            <h2 className="font-playfair text-2xl font-semibold text-[#1A1A1A] mb-6">
              Education
            </h2>

            {data.education.map((edu, index) => (
              <div
                key={index}
                className="relative mb-6 last:mb-0 group"
                onMouseEnter={() => setHoveredSection(`education-${index}`)}
                onMouseLeave={() => setHoveredSection(null)}
              >
                {hoveredSection === `education-${index}` && (
                  <Pencil className="absolute -top-2 -right-2 w-4 h-4 text-[#2C5F4F] opacity-0 group-hover:opacity-100 transition-all duration-150 transform group-hover:-translate-y-0.5 print:hidden" />
                )}

                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <EditableField
                      value={edu.institution}
                      onChange={(value) => {
                        const newEdu = [...data.education];
                        newEdu[index].institution = value;
                        updateField(['education'], newEdu);
                      }}
                      className="font-inter text-base font-medium text-[#1A1A1A]"
                    />
                    <EditableField
                      value={edu.degree}
                      onChange={(value) => {
                        const newEdu = [...data.education];
                        newEdu[index].degree = value;
                        updateField(['education'], newEdu);
                      }}
                      className="font-inter text-sm text-[#6B6B6B]"
                    />
                  </div>

                  <div className="text-right">
                    <EditableField
                      value={edu.date}
                      onChange={(value) => {
                        const newEdu = [...data.education];
                        newEdu[index].date = value;
                        updateField(['education'], newEdu);
                      }}
                      className="font-inter text-xs text-[#6B6B6B] uppercase tracking-wider"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Skills Section */}
          {data.skills && data.skills.length > 0 && (
            <div
              className="relative group"
              onMouseEnter={() => setHoveredSection('skills')}
              onMouseLeave={() => setHoveredSection(null)}
            >
              {hoveredSection === 'skills' && (
                <Pencil className="absolute -top-2 -right-2 w-4 h-4 text-[#2C5F4F] opacity-0 group-hover:opacity-100 transition-all duration-150 transform group-hover:-translate-y-0.5 print:hidden" />
              )}

              <h2 className="font-playfair text-2xl font-semibold text-[#1A1A1A] mb-4">
                Skills
              </h2>

              <EditableField
                value={data.skills.join(' • ')}
                onChange={(value) => updateField(['skills'], value.split(' • ').map(s => s.trim()))}
                className="font-inter text-sm text-[#1A1A1A]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
