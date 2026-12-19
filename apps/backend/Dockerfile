FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish src/InvestmentPortfolioTracker.Api -c Release -o /out --no-self-contained

FROM mcr.microsoft.com/dotnet/aspnet:11.0-alpine
RUN apk add --no-cache icu-libs icu-data-full tzdata \
    && mkdir /data \
    && chown app:app /data
ENV DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=false
WORKDIR /app
COPY --from=build /out .
USER app
EXPOSE 8080
ENTRYPOINT ["dotnet", "InvestmentPortfolioTracker.Api.dll"]
