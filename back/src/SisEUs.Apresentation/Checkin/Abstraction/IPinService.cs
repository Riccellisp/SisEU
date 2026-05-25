using SisEUs.Application.Checkin.DTOs.Resposta;
using SisEUs.Application.Comum.Resultados;

namespace SisEUs.Application.Checkin.Abstraction
{
    public interface IPinService
    {
        Task<Resultado<PinResposta>> GerarNovoPinAsync();
        Task<Resultado<PinResposta>> ObterPinAtivoAsync();
        Task<Resultado<ValidarPinResposta>> ValidarApenasPinAsync(string pin);
        Task<Resultado> ValidarCheckinCompletoAsync(string pin, string latitude, string longitude);
        Task<Resultado> RegistrarCheckOutAsync(string latitude, string longitude);

        Task<Resultado<IEnumerable<RelatorioCheckinResposta>>> ObterDadosRelatorioCheckinAsync();
    }
}