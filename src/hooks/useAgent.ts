import { useCallback, useState } from 'react';
import { getResponse } from '../data/agent';

interface AgentState {
  isVisible: boolean;
  isLoading: boolean;
  responseHtml: string;
}

export function useAgent() {
  const [state, setState] = useState<AgentState>({
    isVisible: false,
    isLoading: false,
    responseHtml: '',
  });

  const ask = useCallback((question: string) => {
    setState({ isVisible: true, isLoading: true, responseHtml: '' });
    setTimeout(() => {
      setState({
        isVisible: true,
        isLoading: false,
        responseHtml: getResponse(question),
      });
    }, 900);
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, isVisible: false }));
  }, []);

  return { ...state, ask, close };
}
