'use client';
import {
  WebPreview,
  WebPreviewBody,
  WebPreviewNavigation,
  WebPreviewUrl,
} from '@/components/ui/shadcn-io/ai/web-preview';
const Example = () => {
  return (
    <div className="p-8 w-full" style={{ height: '500px' }}>
      <WebPreview defaultUrl="https://sdk.vercel.ai/docs">
        <WebPreviewNavigation>
          <WebPreviewUrl />
        </WebPreviewNavigation>
        <WebPreviewBody />
      </WebPreview>
    </div>
  );
};
export default Example;
