import { useState } from "react";
import './ShortsList.css';

type ShortItem = {
    id: number;
    title: string;
    thumbnail: string;
    videoUrl: string;
};

const shortsData: ShortItem[] = [
    {
        id: 1,
        title: "한국의 도시락 컵라면이 러시아 국민라면이 된 이유",
        thumbnail: "https://postfiles.pstatic.net/MjAyNjAzMjRfODkg/MDAxNzc0MzU3NTczNTU3.MeI7r_e_SyVzniICTIElSloBpoJ8vxo1O52clIckexkg.q-2Sr9o0qsjEFyld-RnLlubKspq-tCTzpWeZOA1sn2Yg.PNG/shorts1.png?type=w773",
        videoUrl: "https://www.youtube.com/embed/XmR4UupavKk"
    },
    {
        id: 2,
        title: "시구에서 뱀직구 던지는거 처음보네요",
        thumbnail: "https://postfiles.pstatic.net/MjAyNjAzMjRfMjY0/MDAxNzc0MzU3NTczNjk4.2HiFgb8Du-xK8STtFj8XaZW17VrAqz9ujlvVZX3e9ygg.vbuh_5szjqgsfR4uxhHsKvPl0dW5u3FMfSucYK5eOyAg.PNG/shorts2.png?type=w773",
        videoUrl: "https://www.youtube.com/embed/r6BMq3Z2X9Y"
    },
    {
        id: 3,
        title: "비 피하다 들어간 중국집에서 인생 맛집을 만난 영국인",
        thumbnail: "https://postfiles.pstatic.net/MjAyNjAzMjRfMjE2/MDAxNzc0MzU3NTczMzAz.tU-EqMenaK6trwsNX8zPo6TNXffPHF6novXVQHfX9Tgg.GynkpMrpqUKH1tQrlLIjlqXNzEhOqzYEPi-VVOXXQogg.PNG/shorts3.png?type=w773",
        videoUrl: "https://www.youtube.com/embed/XoiZovXg4KE"
    },
]

export const ShortsList = () =>
{

    const [selectedShort, setSelectedShort] = useState<ShortItem | null>(null);

    return (
        <div className="ShortsList">
            <div className="shorts-list">
                {shortsData.map((item, idx) => (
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

    )
}