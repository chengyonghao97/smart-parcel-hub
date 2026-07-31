import { Button, Card, Input, List, Select, Space, Typography } from 'antd';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { chatWithAssistant, getParcels } from '../api/mockApi';
import type { ChatMessage } from '../types';

function AssistantPage() {
  const location = useLocation();
  const defaultParcelId = (location.state as { parcelId?: string } | null)?.parcelId;
  const { data: parcels = [] } = useQuery({ queryKey: ['parcels', 'assistant'], queryFn: () => getParcels() });
  const [parcelId, setParcelId] = useState<string | undefined>(defaultParcelId);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: '你好，我可以帮你解释物流状态、分析异常原因，也可以生成处理建议。'
    }
  ]);
  const selectedParcel = useMemo(() => parcels.find((parcel) => parcel.id === parcelId), [parcelId, parcels]);
  const mutation = useMutation({
    mutationFn: (input: string) => chatWithAssistant(input, parcelId, messages),
    onSuccess: (answer) => {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: 'assistant',
          content: answer,
          parcelId
        }
      ]);
    }
  });

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      content: text,
      parcelId
    };
    setMessages((current) => [...current, userMessage]);
    setQuestion('');
    mutation.mutate(text);
  };

  return (
    <div className="assistant-layout">
      <Card title="AI 客服" className="chat-panel">
        <List
          className="chat-list"
          dataSource={messages}
          renderItem={(item) => (
            <List.Item className={item.role === 'user' ? 'chat-item user' : 'chat-item'}>
              <div className="chat-bubble">
                <Typography.Text>{item.content}</Typography.Text>
              </div>
            </List.Item>
          )}
        />
        <Space.Compact className="chat-input">
          <Input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onPressEnter={() => send(question)}
            placeholder="例如：为什么派送失败？那我现在该怎么办？"
          />
          <Button type="primary" loading={mutation.isPending} onClick={() => send(question)}>
            发送
          </Button>
        </Space.Compact>
      </Card>
      <Card title="关联快递" className="context-panel">
        <Space direction="vertical" size={16} className="page-stack">
          <Select
            placeholder="选择一个快递"
            value={parcelId}
            onChange={setParcelId}
            options={parcels.map((parcel) => ({
              value: parcel.id,
              label: `${parcel.itemName} | ${parcel.exceptionType}`
            }))}
          />
          {selectedParcel ? (
            <Space direction="vertical" size={8}>
              <Typography.Text strong>{selectedParcel.itemName}</Typography.Text>
              <Typography.Text>{selectedParcel.latestNode}</Typography.Text>
              <Typography.Text type="secondary">{selectedParcel.ai.summary}</Typography.Text>
              <Button onClick={() => send('请帮我生成处理建议')}>生成处理建议</Button>
              <Button onClick={() => send('请帮我生成客服回复')}>生成客服回复</Button>
            </Space>
          ) : (
            <Typography.Text type="secondary">选择快递后，多轮对话会围绕该包裹继续。</Typography.Text>
          )}
        </Space>
      </Card>
    </div>
  );
}

export default AssistantPage;
