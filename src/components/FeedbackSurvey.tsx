import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { SurveyData } from '@/lib/storage';

const LIKERT_OPTIONS = [
  { value: "1", label: "Not at all" },
  { value: "2", label: "Slightly" },
  { value: "3", label: "Moderately" },
  { value: "4", label: "Very" },
  { value: "5", label: "Extremely" }
];

interface FeedbackSurveyProps {
  onComplete: (surveyData: SurveyData) => void;
}

const FeedbackSurvey: React.FC<FeedbackSurveyProps> = ({ onComplete }) => {
  const [surveyData, setSurveyData] = useState<SurveyData>({
    priorAwareness: "",
    techniqueHelpfulness: "",
    noviceLearnerBenefit: "",
    explanationHelpfulness: "",
    feedbackEffectiveness: "",
    improvements: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(surveyData);
  };

  const LikertQuestion = ({ 
    question, 
    value, 
    onChange 
  }: { 
    question: string; 
    value: string; 
    onChange: (value: string) => void;
  }) => (
    <div className="space-y-3">
      <Label className="text-sm text-slate-800">{question}</Label>
      <RadioGroup value={value} onValueChange={onChange} className="grid grid-cols-5 gap-2">
        {LIKERT_OPTIONS.map((option) => (
          <div key={option.value} className="flex flex-col items-center space-y-1">
            <RadioGroupItem 
              value={option.value} 
              id={`${question.slice(0, 20)}-${option.value}`}
              className="h-4 w-4"
            />
            <Label 
              htmlFor={`${question.slice(0, 20)}-${option.value}`}
              className="text-xs text-slate-600 text-center"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6">
        <LikertQuestion
          question="Prior to this survey, how aware were you of the techniques used for pronouncing Hindi letters as prescribed in the description?"
          value={surveyData.priorAwareness}
          onChange={(value) => setSurveyData(prev => ({ ...prev, priorAwareness: value }))}
        />

        <LikertQuestion
          question="How much do these techniques aid you in your understanding of how to pronounce certain letters of the Hindi alphabet?"
          value={surveyData.techniqueHelpfulness}
          onChange={(value) => setSurveyData(prev => ({ ...prev, techniqueHelpfulness: value }))}
        />

        <LikertQuestion
          question="Do you believe that a novice Hindi learner will be able to incorporate them to improve their pronunciation?"
          value={surveyData.noviceLearnerBenefit}
          onChange={(value) => setSurveyData(prev => ({ ...prev, noviceLearnerBenefit: value }))}
        />

        <LikertQuestion
          question="How helpful were the explanation and level of detail in your understanding of the Hindi pronunciation?"
          value={surveyData.explanationHelpfulness}
          onChange={(value) => setSurveyData(prev => ({ ...prev, explanationHelpfulness: value }))}
        />

        <LikertQuestion
          question="How effective do you think this feedback would be in helping someone learn Hindi pronunciation?"
          value={surveyData.feedbackEffectiveness}
          onChange={(value) => setSurveyData(prev => ({ ...prev, feedbackEffectiveness: value }))}
        />

        <div className="space-y-2">
          <Label htmlFor="improvements" className="text-sm text-slate-800">
            What are your views on the Dhvani app and its effectiveness in teaching Hindi pronunciation?
          </Label>
          <Textarea
            id="improvements"
            value={surveyData.improvements}
            onChange={(e) => setSurveyData(prev => ({ ...prev, improvements: e.target.value }))}
            className="min-h-24 border-slate-200"
            placeholder="Share your thoughts..."
          />
        </div>
      </div>

      <Button 
        type="submit"
        className="w-full bg-slate-800 hover:bg-slate-700"
        disabled={Object.values(surveyData).slice(0, -1).some(value => !value)}
      >
        Submit Feedback
      </Button>
    </form>
  );
};

export default FeedbackSurvey;