import Container from '../common/Container'
import Button from '../ui/Button'

function CTA() {
  return (
    <section className='py-24'>
      <Container>
        <div className='bg-blue-600 rounded-3xl p-12 text-center'>
          <h2 className='text-4xl font-bold mb-6'>
            Ready To Build?
          </h2>

          <p className='mb-8'>
            Create stunning frontend experiences.
          </p>

          <Button text='Start Project' />
        </div>
      </Container>
    </section>
  )
}

export default CTA