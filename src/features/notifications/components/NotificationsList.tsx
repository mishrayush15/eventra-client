import NotificationItem from './NotificationItem'

const notifications = [
  {
    club: 'Yuvarth Club',
    time: '10 min ago',
    message: 'Our club is organizing an entrepreneurship event on 10th of August . See you all at Prayag auditorium !!',
  },
  {
    club: 'Design Club',
    time: '1d ago',
    message: 'The venue for Poster Making Competition has been changed. Now the event will take place at Library, SOC Building',
  },
  {
    club: 'Impact Club',
    time: '2d ago',
    message: 'The registration deadline for Voltra 2k26 has been extended to 11th August. Register now !!',
  },
]

const NotificationsList = () => {
  return (
    <section className="bg-white">
      {notifications.map((notification) => (
        <NotificationItem key={notification.club} {...notification} />
      ))}
      <div className="h-24 bg-white" aria-hidden="true" />
    </section>
  )
}

export default NotificationsList
