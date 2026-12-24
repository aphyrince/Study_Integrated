const PeerPage = () => {
    return (
        <div>
            <input id='email' type='checkbox' className='peer sr-only' />
            <label
                htmlFor='email'
                className='cursor-pointer rounded-lg border p-4 peer-checked:border-blue-500 peer-checked:bg-blue-50'
            >
                이메일 알림 받기
            </label>
        </div>
    );
};

export default PeerPage;
