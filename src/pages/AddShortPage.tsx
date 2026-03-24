import {useState} from "react";
import {useNavigate} from "react-router-dom";
import type {ShortItem} from "../types/short";

type AddShortPageProps = {
    onAddShort: (item: ShortItem) => void;
}

export const AddShortPage = (props: AddShortPageProps) => {

    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [thumbnail, setThumbnail] = useState("");
    const [videoId, setVideoId] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title.trim() || !thumbnail.trim() || !videoId.trim()) {
            alert("모든 항목을 입력해 주세요.");
            return;
        }

        const newShort: ShortItem = {
            id: Date.now(),
            title,
            thumbnail,
            videoUrl: `https://www.youtube.com/embed/${videoId}`,
        };

        props.onAddShort(newShort);
        navigate("/");
    }

    return (
        <div style={{ padding: "20px", maxWidth: "500px" }}>
            <h1>쇼츠 추가</h1>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "12px" }}>
                    <label>제목</label>
                    <br />
                    <input
                        type="text"
                        value={title}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setTitle(e.target.value)
                        }
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <div style={{ marginBottom: "12px" }}>
                    <label>썸네일 URL</label>
                    <br />
                    <input
                        type="text"
                        value={thumbnail}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setThumbnail(e.target.value)
                        }
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <div style={{ marginBottom: "12px" }}>
                    <label>YouTube videoId</label>
                    <br />
                    <input
                        type="text"
                        value={videoId}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setVideoId(e.target.value)
                        }
                        placeholder="예: dQw4w9WgXcQ"
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <div style={{ display: "flex", gap: "8px" }}>
                    <button type="submit">저장</button>
                    <button type="button" onClick={() => navigate("/")}>
                        취소
                    </button>
                </div>
            </form>
        </div>
    )
}