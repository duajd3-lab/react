import { useEffect, useState } from 'react'
import axios from 'axios'
import "../todolist.scss";

function TodoList({data, setData}) {

    // useEffect -> 데이터 가져오기
    useEffect(function () {
        // 서버 요청
        axios.get("http://localhost:3001/todolist")
            .then(res => {
                setData(res.data); // 상태 업데이트

            });

    }, [])

    return (
        <ul className='list'>
            {
                data.map(function (item) {
                    return <li key={item.id}>
                        {item.todo}
                        <span>
                            <button>수정</button>
                            <button>삭제</button>
                            <button>완료</button>
                        </span>
                    </li>
                })
            }

        </ul>
    )
}

export default TodoList