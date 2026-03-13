import React, { useState } from 'react'

let intial = [
    { id: Date.now(), name: '홍길동' }
];

function Etc() {
    let [data, setData] = useState(intial);

    // 내용 추가
    function saveFun(e) {
        e.preventDefault();

        //값을 저장하는 방법 => [...data, {id:1, name:value}]
        let value = e.target.n.value;

        setData([...data, { id: Date.now(), name: value }]);
    }

    // 삭제 
    function deleteFun(id) {
        setData(
            data.filter(n => n.id != id)
        );
    }

    let [imgData, setImgData] = useState([]);

    // 이미지
    let g = {
        save: function (e) {
            e.preventDefault();
            setImgData([...imgData, e.target.img.value]);
        },
        del: function () { }
    };


    return (
        <div>
            <h2>Etc</h2>
            <div>
                <form onSubmit={(e) => saveFun(e)}>
                    <input type="text" name="n" />
                    <button>저장</button>
                </form>

                <ul>
                    {/* <li>
                        <span>홍길동</span>
                        <button>삭제</button>
                    </li> */}

                    {
                        data.map(function (n) {
                            return <li key={n.id}><span>{n.name}</span>
                                < button onClick={(e) => deleteFun(n.id)}>삭제</button>
                            </li>;
                        })
                    }

                </ul>
            </div>


            <div>
                <form onSubmit={(e) => g.save(e)}>
                    <input type="text" name="img" />
                    <button>저장</button>
                </form>
            </div>


            <ul>
                {
                    imgData.map((item) =>
                        <li><Image url={item} /></li>
                    )
                }

            </ul>
        </div>
    )
}

function Image({ url }) {
    let [like, setLike] = useState(0);
    return (
        <>
            <img src={url} width="200" />
            <button onClick={()=> setLike(like+1)}>
                {like}
                </button>
        </>
    );
}



export default Etc