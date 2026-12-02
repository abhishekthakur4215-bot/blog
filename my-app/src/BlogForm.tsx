
import { useRef, useState } from "react";
import "./BlogForm.css";

export type BlogPost = {
  title: string;
  category: string;
  author: string;
  date: string;
  image: string;
  description: string;
  fullDescription: string;
  authorBio: string;
  extraBios: string[];
};

type BlogFormProps = {
  onClose: () => void;
  onPost: (blog: BlogPost) => void;
};

export default function BlogForm({ onClose, onPost }: BlogFormProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [authorBio, setAuthorBio] = useState("");
  const [extraDescriptions, setExtraDescriptions] = useState<string[]>([]);
  const [extraBios, setExtraBios] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState("");
  const [titleError, setTitleError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleCancel() {
    setTitle("");
    setCategory("");
    setCoverImage(null);
    setDescription("");
    setAuthorBio("");
    setExtraDescriptions([]);
    setExtraBios([]);
    setShowPreview(false);
    setError("");
    setTitleError("");
    setCategoryError("");
    setDescriptionError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handlePreview() {
    let isValid = true;

    setTitleError("");
    setCategoryError("");
    setDescriptionError("");
    setError("");

    if (title.trim().length < 10) {
      setTitleError("Title must be at least 10 characters.");
      isValid = false;
    }

    if (!category.trim()) {
      setCategoryError("Category is required.");
      isValid = false;
    }

    if (!coverImage) {
      setError("Cover image is required.");
      isValid = false;
    }

    if (!description.trim()) {
      setDescriptionError("Blog description is required.");
      isValid = false;
    }

    if (!isValid) {
      setShowPreview(false);
      return;
    }

    setShowPreview(true);
  }

  function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image.");
        return;
      }

      setCoverImage(file);
      setError("");
    }
  }

  function addDescription() {
    setExtraDescriptions((previous) => [...previous, ""]);
  }

  function addBio() {
    setExtraBios((previous) => [...previous, ""]);
  }

  function updateExtraDescription(index: number, value: string) {
    setExtraDescriptions((previous) =>
      previous.map((item, i) => (i === index ? value : item))
    );
  }

  function updateExtraBio(index: number, value: string) {
    setExtraBios((previous) =>
      previous.map((item, i) => (i === index ? value : item))
    );
  }

  // Post blog functionality
  function handlePost() {
    if (!coverImage || isPosting) return;

    setIsPosting(true);

    const reader = new FileReader();

    reader.onload = () => {
      const fullContent = [
        description,
        ...extraDescriptions,
      ]
        .filter((item) => item.trim())
        .join("\n\n");

      const newBlog: BlogPost = {
        title: title.trim(),
        category: category.trim(),
        author: "MY Bharat User",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        image: reader.result as string,
        description:
          fullContent.length > 180
            ? fullContent.slice(0, 180) + "..."
            : fullContent,
        fullDescription: fullContent,
        authorBio: authorBio.trim(),
        extraBios: extraBios.filter((item) => item.trim()),
      };

      try {
        onPost(newBlog);
      } catch (err) {
        console.error("Error posting blog:", err);
        setIsPosting(false);
      }
    };

    reader.onerror = () => {
      setIsPosting(false);
      alert("Unable to upload image. Please try again.");
    };

    reader.readAsDataURL(coverImage);
  }

  // Preview Page
  if (showPreview) {
    return (
      <main className="blog-form-page preview-page">
        <div className="blog-form-container preview-container">

          <button
            className="go-back"
            onClick={() => setShowPreview(false)}
            type="button"
          >
            <span className="back-arrow">←</span>
            Go Back
          </button>

          <h1 className="form-heading preview-heading">
            Preview
          </h1>

          <div className="preview-section">
            <label>
              Title <span className="required-star">*</span>
            </label>
            <p>{title}</p>
          </div>

          <div className="preview-section">
            <label>Upload Cover Image</label>

            {coverImage && (
              <img
                className="preview-cover"
                src={URL.createObjectURL(coverImage)}
                alt="Blog cover"
              />
            )}
          </div>

          <div className="preview-section">
            <label>Select Category</label>
            <p>{category}</p>
          </div>

          <div className="preview-section">
            <label>
              Body Text <span className="required-star">*</span>
            </label>

            <p className="preview-body-text">
              {description}
            </p>

            {extraDescriptions
              .filter((item) => item.trim())
              .map((item, index) => (
                <p className="preview-body-text" key={index}>
                  {item}
                </p>
              ))}
          </div>

          {authorBio.trim() && (
            <div className="preview-section author-preview-section">
              <label>Author Bio</label>

              <p className="preview-body-text">
                {authorBio}
              </p>

              {extraBios
                .filter((item) => item.trim())
                .map((item, index) => (
                  <p className="preview-body-text" key={index}>
                    {item}
                  </p>
                ))}
            </div>
          )}

          <div className="preview-bottom-actions">
            <button
              type="button"
              className="edit-preview-button"
              onClick={() => setShowPreview(false)}
            >
              Edit
            </button>

            <button
              type="button"
              className="post-preview-button"
              onClick={handlePost}
              disabled={isPosting}
            >
              {isPosting ? "Posting..." : "Post"}
            </button>
          </div>

        </div>
      </main>
    );
  }

  // Blog Form Page
  return (
    <main className="blog-form-page">
      <div className="blog-form-container">

        <button
          className="go-back"
          onClick={onClose}
          type="button"
        >
          <span className="back-arrow">←</span> Go Back
        </button>

        <h1 className="form-heading">Write</h1>

        <p className="form-intro">
          Share your thoughts, experiences, and ideas with the nation. Write
          your blog on MY Bharat Voice and let your words inspire, inform, and
          connect with readers across!
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handlePreview();
          }}
        >
          <div className="form-field title-field">
            <label htmlFor="blog-title">
              Title <span>*</span>
            </label>

            <input
              id="blog-title"
              type="text"
              placeholder="Enter Title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setTitleError("");
              }}
              maxLength={200}
            />

            {titleError && (
              <p className="field-error">{titleError}</p>
            )}
          </div>

          <div className="form-row">

            <div className="form-field">
              <label htmlFor="blog-category">
                Category <span>*</span>
              </label>

              <input
                id="blog-category"
                type="text"
                placeholder="Enter category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setCategoryError("");
                }}
              />

              {categoryError && (
                <p className="field-error">{categoryError}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="cover-image">
                Upload Cover Image <span>*</span>
              </label>

              <button
                className="upload-box"
                type="button"
                onClick={() => fileInputRef.current?.click()}
              >
                <span title={coverImage?.name || "Upload Image"}>
                  {coverImage ? coverImage.name : "Upload Image"}
                </span>

                <svg
                  className="upload-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 16V4" />
                  <path d="m7 9 5-5 5 5" />
                  <path d="M20 16.5v3A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-3" />
                </svg>
              </button>

              <input
                ref={fileInputRef}
                id="cover-image"
                className="hidden-file-input"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />

              {error && (
                <p className="field-error">{error}</p>
              )}

              {coverImage && (
                <div className="image-preview-box">
                  <img
                    className="uploaded-cover-preview"
                    src={URL.createObjectURL(coverImage)}
                    alt="Uploaded cover"
                  />

                  <button
                    type="button"
                    className="remove-image-button"
                    onClick={() => {
                      setCoverImage(null);
                      setError("");

                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-field text-area-field">
            <label htmlFor="blog-description">
              Blog description <span>*</span>
            </label>

            <div className="textarea-wrap">
              <textarea
                id="blog-description"
                placeholder="Write your blog description..."
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value.slice(0, 5000));
                  setDescriptionError("");
                }}
                maxLength={5000}
              />

              <span className="character-count">
                {description.length}/5000
              </span>
            </div>

            {descriptionError && (
              <p className="field-error">{descriptionError}</p>
            )}
          </div>

          {extraDescriptions.map((item, index) => (
            <div className="form-field text-area-field" key={index}>
              <label htmlFor={`extra-description-${index}`}>
                Additional content {index + 1}
              </label>

              <div className="textarea-wrap">
                <textarea
                  id={`extra-description-${index}`}
                  placeholder="Write more content..."
                  value={item}
                  onChange={(event) =>
                    updateExtraDescription(
                      index,
                      event.target.value.slice(0, 5000)
                    )
                  }
                  maxLength={5000}
                />

                <span className="character-count">
                  {item.length}/5000
                </span>
              </div>
            </div>
          ))}

          <button
            className="add-content-button"
            type="button"
            aria-label="Add more blog content"
            onClick={addDescription}
          >
            +
          </button>

          <div className="form-field text-area-field author-field">
            <label htmlFor="author-bio">Author Bio</label>

            <div className="textarea-wrap">
              <textarea
                id="author-bio"
                placeholder="Short author bio..."
                value={authorBio}
                onChange={(event) =>
                  setAuthorBio(event.target.value.slice(0, 500))
                }
                maxLength={500}
              />

              <span className="character-count">
                {authorBio.length}/500
              </span>
            </div>
          </div>

          {extraBios.map((item, index) => (
            <div className="form-field text-area-field" key={index}>
              <label htmlFor={`extra-bio-${index}`}>
                Additional author information {index + 1}
              </label>

              <div className="textarea-wrap">
                <textarea
                  id={`extra-bio-${index}`}
                  placeholder="Write more about the author..."
                  value={item}
                  onChange={(event) =>
                    updateExtraBio(
                      index,
                      event.target.value.slice(0, 500)
                    )
                  }
                  maxLength={500}
                />

                <span className="character-count">
                  {item.length}/500
                </span>
              </div>
            </div>
          ))}

          <button
            className="add-content-button bio-add-button"
            type="button"
            aria-label="Add more author information"
            onClick={addBio}
          >
            +
          </button>

          <div className="form-actions">
            <button
              className="cancel-button"
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              className="preview-button"
              type="submit"
            >
              Preview
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}
