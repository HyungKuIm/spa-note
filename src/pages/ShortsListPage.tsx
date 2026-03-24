import {Link} from "react-router-dom";
import type {ShortItem} from "../types/short";
import {useState} from "react";
import ReactPaginate from "react-paginate";
import './ShortList.scss';

type ShortsListPageProps = {
    shortsData: ShortItem[];
}

export const ShortsListPage = (props: ShortsListPageProps) => {
    const [selectedShort, setSelectedShort] = useState<ShortItem | null>(null);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 6;

    const offset = currentPage * itemsPerPage;
    const currentItems = props.shortsData.slice(offset, offset + itemsPerPage);
    const pageCount = Math.ceil(props.shortsData.length / itemsPerPage);

    const handlePageClick = (event: { selected: number }) => {
        setCurrentPage(event.selected);
    }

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
                    {currentItems.map((item, idx) => (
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

                {pageCount > 1 && (
                    <div style={{ marginTop: "24px" }}>
                        <ReactPaginate
                            previousLabel={"이전"}
                            nextLabel={"다음"}
                            breakLabel={"..."}
                            pageCount={pageCount}
                            marginPagesDisplayed={1}
                            pageRangeDisplayed={3}
                            onPageChange={handlePageClick}
                            containerClassName={"pagination"}
                            activeClassName={"active"}
                            previousClassName={"page-item"}
                            nextClassName={"page-item"}
                            pageClassName={"page-item"}
                            breakClassName={"page-item"}
                            pageLinkClassName={"page-link"}
                            previousLinkClassName={"page-link"}
                            nextLinkClassName={"page-link"}
                            breakLinkClassName={"page-link"}
                        />
                    </div>
                )}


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