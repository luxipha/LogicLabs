import React from 'react';
import {DataDrivenLesson} from '../shared/DataDrivenLesson';
import content from './content.json';
import {FieldGoalCoding} from './FieldGoalCoding';

export const FieldGoalLesson: React.FC<{
  onHome?: () => void;
  onComplete?: () => void;
  warmupVideoUrl?: string;
  onDraw?: () => void;
  onBoard?: () => void;
}> = (props) => <DataDrivenLesson content={content} {...props} codingStage={() => <FieldGoalCoding />} />;

export default FieldGoalLesson;
