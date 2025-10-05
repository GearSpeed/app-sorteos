import apiClient from '../utils/axios.utils';
import type { AxiosResponse } from 'axios';

export interface YTComment {
  id: string;
  author: string;
  text: string;
  publishedAt: string;
  likeCount: number;
}

interface ApiResponse {
  success: boolean;
  data: YTComment[];
  count: number;
  filters: {
    videoId: string;
    hashtag: string | null;
  };
}

export async function getComments(videoId: string, hashtag?: string): Promise<YTComment[]> {
  try {
    const params: Record<string, string> = { videoId };
    if (hashtag && hashtag.trim()) {
      params.hashtag = hashtag.trim();
    }

    const response: AxiosResponse<ApiResponse> = await apiClient.get('/youtube/comments', {
      params
    });

    return response.data.data;
  } catch (error) {
    console.error('Error fetching YouTube comments:', error);
    throw new Error('Failed to fetch YouTube comments');
  }
}

export async function getCommentsWithMetadata(videoId: string, hashtag?: string): Promise<ApiResponse> {
  try {
    const params: Record<string, string> = { videoId };
    if (hashtag && hashtag.trim()) {
      params.hashtag = hashtag.trim();
    }

    const response: AxiosResponse<ApiResponse> = await apiClient.get('/youtube/comments', {
      params
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching YouTube comments:', error);
    throw new Error('Failed to fetch YouTube comments');
  }
}