import { type Edital , editais } from "../data/editais";

function SelectionProcessSection(){


  return (
    <section
      id="faca-parte"
      className="py-24 bg-[#f7f8fa] relative overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-primary blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* Título */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6">
            Faça parte da nossa Empresa Júnior
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Quer desenvolver seus conhecimentos, participar de projetos reais
            e fazer parte da EJP PUC Minas Barreiro? Confira nossos editais.
          </p>
        </div>

        {/* Editais */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">


          {
            (editais ?? []).map((edital:Edital) =>{
              return(
                <div className="bg-background border border-border rounded-2xl p-8 shadow-sm flex flex-col">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-5">
                      {edital.status}
                    </span>

                    <h3 className="text-2xl font-bold text-primary mb-3">
                      Processo Seletivo {edital.semestre}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {edital.descricao}
                    </p>
                  </div>

                  {edital.link &&
                    <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-8">
                      <a
                        href={edital.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gradient-cta flex-1 px-6 py-3 rounded-xl text-accent-foreground font-bold text-center hover:opacity-90 transition-opacity"
                      >
                        Ver {edital.tipo}
                      </a>

                    </div>
                  }
                  {/* Botão alinhado com os demais */}
                  
                </div>
              )
            })
          }

        </div>
      </div>
    </section>
  );
};

export default SelectionProcessSection;
