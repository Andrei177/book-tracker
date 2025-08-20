import { type ReactNode } from 'react'

type ModalProps = {
    isShowModal: boolean,
    setIsShowModal: (bool: boolean) => void,
    children: ReactNode
}

export const Modal = ({ children, isShowModal, setIsShowModal }: ModalProps) => {

    const handleHide = () => {
        setIsShowModal(false);
    }

    return (
        <>
            {
                isShowModal &&
                <div
                    className="fixed inset-0 bg-[rgba(0,0,0,0.7)] flex items-center justify-center z-50"
                    onClick={handleHide}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-xl p-6 w-full max-w-md mx-4"
                    >
                        {children}
                    </div>
                </div>
            }
        </>

    )
}
