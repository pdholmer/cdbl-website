interface TicketStubProps {
  name: string;
  ages: string;
  fee: string;
}

/** One division as a ticket stub: name and ages above the perforation, the fee below it. */
const TicketStub = ({ name, ages, fee }: TicketStubProps) => (
  <div className="ticket-stub-wrap" data-testid="ticket-stub">
    <article className="ticket-stub">
      <div className="px-5 pt-5 pb-4">
        <h3 className="font-display font-extrabold text-3xl leading-none tracking-[-0.01em]">{name}</h3>
        <p className="label-caps mt-2 text-muted-foreground">Ages {ages}</p>
      </div>
      <div className="ticket-stub-fee px-5">
        <p className="label-caps !text-xs text-muted-foreground">2027 fee</p>
        <p className="font-display font-extrabold text-3xl leading-none tabular-nums text-primary mt-1">{fee}</p>
      </div>
    </article>
  </div>
);

export default TicketStub;
