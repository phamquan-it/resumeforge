// src/components/projects/ProjectSuggestionPanel.tsx
import React, { useState } from 'react';
import { Plus, Check, X, Lightbulb } from 'lucide-react';
import { useProjectEffect } from '../../hooks/useProjectEffect';
import type { Project } from '../../types';
import { Card, Tag, Button, Space, Empty, Progress, Spin, Divider, Typography } from 'antd';

const { Text, Title } = Typography;

interface ProjectSuggestionPanelProps {
  onAddProject?: (project: Project) => void;
  onClose?: () => void;
  isPopup?: boolean;
}

export const ProjectSuggestionPanel: React.FC<ProjectSuggestionPanelProps> = ({
  onAddProject,
  onClose,
}) => {
  const [selectedProjects, setSelectedProjects] = useState<Set<string>>(new Set());
  const { suggestions, addedProjects, isAnalyzing, getSuggestedSkills } = useProjectEffect();

  const suggestedSkills = getSuggestedSkills();

  const handleAddProject = (project: Project) => {
    if (onAddProject) {
      onAddProject(project);
    }
    setSelectedProjects((prev) => new Set(prev).add(project.id));
  };

  const handleAddAll = () => {
    suggestions.forEach((s) => {
      if (onAddProject) {
        onAddProject(s.project);
      }
      setSelectedProjects((prev) => new Set(prev).add(s.project.id));
    });
  };

  const renderContent = () => {
    if (isAnalyzing) {
      return (
        <div style={{ textAlign: 'center', padding: 24 }}>
          <Spin tip="Đang phân tích kỹ năng..." />
        </div>
      );
    }

    if (suggestions.length === 0 && addedProjects.length === 0) {
      return (
        <Empty description="Chưa có gợi ý dự án nào. Thêm kỹ năng để nhận đề xuất!">
          {suggestedSkills.length > 0 && (
            <Space wrap size={4} style={{ marginTop: 8 }}>
              {suggestedSkills.slice(0, 6).map((skill, i) => (
                <Tag key={i} color="geekblue">{skill}</Tag>
              ))}
            </Space>
          )}
        </Empty>
      );
    }

    return (
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        {/* Added projects */}
        {addedProjects.length > 0 && (
          <div>
            <Text strong><Check size={14} /> Đã thêm tự động ({addedProjects.length})</Text>
            <div style={{ marginTop: 8 }}>
              {addedProjects.map((project, index) => (
                <div key={index} className="panel-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
                  <span>
                    <strong>{project.name}</strong>
                    <Space size={4} style={{ marginLeft: 8 }}>
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <Tag key={i} style={{ fontSize: 11 }}>{tech}</Tag>
                      ))}
                    </Space>
                  </span>
                  <Check size={16} color="#52c41a" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div>
            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
              <Text strong><Lightbulb size={14} /> Gợi ý cho bạn ({suggestions.length})</Text>
              {suggestions.length > 1 && (
                <Button size="small" icon={<Plus size={14} />} onClick={handleAddAll}>
                  Thêm tất cả ({suggestions.length})
                </Button>
              )}
            </Space>
            <Divider style={{ margin: '8px 0' }} />
            {suggestions.map((suggestion) => {
              const isAdded = selectedProjects.has(suggestion.project.id);
              const totalSkills =
                suggestion.matchedSkills.length + suggestion.missingSkills.length;
              return (
                <Card
                  key={suggestion.project.id}
                  size="small"
                  style={{ marginBottom: 8 }}
                  extra={
                    <Button
                      size="small"
                      type={isAdded ? 'default' : 'primary'}
                      icon={isAdded ? <Check size={14} /> : <Plus size={14} />}
                      disabled={isAdded}
                      onClick={() => handleAddProject(suggestion.project)}
                    >
                      {isAdded ? 'Đã thêm' : 'Thêm'}
                    </Button>
                  }
                >
                  <Space direction="vertical" size={6} style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{suggestion.project.name}</strong>
                      <Tag color={suggestion.matchScore >= 0.6 ? 'green' : 'orange'}>
                        {Math.round(suggestion.matchScore * 100)}% match
                      </Tag>
                    </div>
                    <Progress
                      percent={Math.round(suggestion.matchScore * 100)}
                      size="small"
                    />
                    <Space wrap size={4}>
                      {suggestion.project.technologies.slice(0, 3).map((tech, i) => (
                        <Tag
                          key={i}
                          color={suggestion.matchedSkills.includes(tech) ? 'green' : 'default'}
                          style={{ fontSize: 11 }}
                        >
                          {tech}
                        </Tag>
                      ))}
                      {suggestion.project.technologies.length > 3 && (
                        <Tag style={{ fontSize: 11 }}>+{suggestion.project.technologies.length - 3}</Tag>
                      )}
                    </Space>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {suggestion.matchedSkills.length}/{totalSkills} skills matching
                    </Text>
                  </Space>
                </Card>
              );
            })}
          </div>
        )}

        {/* Suggested skills */}
        {suggestedSkills.length > 0 && (
          <div>
            <Text type="secondary">Thêm các kỹ năng này để có thêm đề xuất:</Text>
            <div style={{ marginTop: 8 }}>
              <Space wrap size={4}>
                {suggestedSkills.slice(0, 8).map((skill, i) => (
                  <Tag key={i} color="purple">{skill}</Tag>
                ))}
              </Space>
            </div>
          </div>
        )}
      </Space>
    );
  };

  return (
    <Card
      size="small"
      title={
        <Space>
          <Lightbulb />
          <Title level={5} style={{ margin: 0 }}>🎯 Dự án đề xuất</Title>
          <Tag color="blue">{suggestions.length}</Tag>
        </Space>
      }
      extra={onClose ? (
        <Button type="text" size="small" icon={<X size={14} />} onClick={onClose} />
      ) : undefined}
    >
      {renderContent()}
    </Card>
  );
};
