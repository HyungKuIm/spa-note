import {Link} from "react-router-dom";
import type {ShortItem} from "../types/short";
import {useState} from "react";
import './ShortsList.css';

type ShortsListPageProps = {
    shortsData: ShortItem[];
}

export const ShortsListPage = (props: ShortsListPageProps) => {
    const [selectedShort, setSelectedShort] = useState<ShortItem | null>(null);

    return (
        <div style={{ padding: "20px" }}>
            <h1>유튜브 쇼츠 목록</h1>

            <div style={{ marginBottom: "16px" }}>
                <Link to="/add">
                    <button>쇼츠 추가</button>
                </Link>
            </div>

            <div className="ShortsList">
                <div className="shorts-list">
                    {props.shortsData.map((item, idx) => (
                        <div
                            key={item.id}
                            className="short-card"
                            onClick={() => setSelectedShort(item)}
                        >
                            <img referrerPolicy="no-referrer" src={item.thumbnail} alt={item.title} />
                            <div style={{ padding: "10px" }}>
                                <p style={{ margin: 0, fontWeight: 600 }}>{item.title}</p>
                            </div>

                        </div>
                    ))}
                </div>

                {selectedShort && (
                    <div className="modal-overlay" onClick={() => setSelectedShort(null)}>
                        <div className="model-content" onClick={(e) => e.stopPropagation()}>
                            <button onClick={() => setSelectedShort(null)}>닫기</button>
                            <h2>{selectedShort.title}</h2>
                            <iframe src={selectedShort.videoUrl}
                                    width={320}
                                    height={560}
                                    title={selectedShort.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen></iframe>
                        </div>
                    </div>
                )}
            </div>

        </div>
    )
}