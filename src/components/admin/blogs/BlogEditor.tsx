import React, { useRef } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { apiCall, getImageUrl } from "../../../services/apiCall";

interface BlogEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const BlogEditor: React.FC<BlogEditorProps> = ({
  value,
  onChange,
  placeholder = "Write your corporate insight article here...",
  disabled = false,
}) => {
  const editorRef = useRef<any>(null);

  // Secure image upload handler linked to our backend /blogs/upload endpoint
  const handleImageUpload = (blobInfo: any, progress: (percent: number) => void): Promise<string> => {
    return new Promise(async (resolve, reject) => {
      try {
        // Convert blob to File
        const file = new File([blobInfo.blob()], blobInfo.filename(), { type: blobInfo.blob().type });
        
        // Upload using apiCall
        const filename = await apiCall.blogs.uploadImage(file);
        // Construct full URL using getImageUrl
        const imageUrl = getImageUrl(filename);
        resolve(imageUrl);
      } catch (error: any) {
        reject(error.message || "Failed to upload image");
      }
    });
  };

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-xs focus-within:ring-1 focus-within:ring-brand-blue-500 focus-within:border-brand-blue-500 transition-all">
      <Editor
        apiKey='1w1vui5p2ncch3jmjniejmn8d4d5xh959ms7njpsy9fgmgu0'
        onInit={(evt, editor) => (editorRef.current = editor)}
        value={value}
        onEditorChange={onChange}
        disabled={disabled}
        init={{
          height: 380,
          menubar: "edit view insert format table tools",
          plugins: [
            "advlist", "autolink", "lists", "link", "image", "charmap", "preview",
            "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
            "insertdatetime", "media", "table", "code", "wordcount"
          ],
          toolbar:
            "undo redo | blocks | " +
            "bold italic forecolor | alignleft aligncenter " +
            "alignright alignjustify | bullist numlist outdent indent | " +
            "removeformat | image link media | code fullscreen",
          content_style:
            "body { font-family: Inter, sans-serif; font-size: 14px; line-height: 1.6; color: #374151; padding: 16px; }",
          placeholder: placeholder,
          branding: false,
          statusbar: true,
          images_upload_handler: handleImageUpload,
          automatic_uploads: true,
          file_picker_types: "image",
          image_advtab: true,
        }}
      />
    </div>
  );
};

export default BlogEditor;