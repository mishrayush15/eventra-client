type NotificationItemProps = {
  club: string
  time: string
  message: string
}

const NotificationItem = ({ club, time, message }: NotificationItemProps) => {
  return (
    <article className="border-b border-[#cfcfcf] bg-[#f2f2f2] px-5 py-3.5 sm:px-6 sm:py-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-serif text-[1rem] leading-tight text-[#7b6a83] sm:text-[1.05rem]">{club}</h2>
        <span className="shrink-0 text-[0.78rem] leading-none text-[#242424] sm:text-[0.82rem]">{time}</span>
      </div>
      <p className="mt-1.5 max-w-[16rem] text-[0.86rem] leading-[1.35] text-[#202020] sm:max-w-none sm:text-[0.92rem]">
        {message}
      </p>
    </article>
  )
}

export default NotificationItem
