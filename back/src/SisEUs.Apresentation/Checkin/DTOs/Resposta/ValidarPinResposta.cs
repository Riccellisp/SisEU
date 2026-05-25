namespace SisEUs.Application.Checkin.DTOs.Resposta
{
    /// <summary>
    /// DTO para resposta de validação de PIN
    /// </summary>
    public record ValidarPinResposta
    (
        bool Valid,
        int? EventoId = null,
        int? SessaoId = null,
        string? Mensagem = null
    );
}
